import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { messageModel } from "../../../routes/mongodb/schemas/messageModel";
import { tripModel } from "../../../routes/mongodb/schemas/tripModel";
import { jwtDecode } from "jwt-decode";
const { auth } = require('express-oauth2-jwt-bearer');
require('dotenv').config();
const router = express.Router();
router.use(cors());
router.use(express.json());
import OpenAI from 'openai';
import payload from "payload";

const jwtCheck = auth({
    audience: process.env.API_AUDIENCE,
    issuerBaseURL: process.env.ISSUER_BASE_URL,
    tokenSigningAlg: 'RS256'
});

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

/* NOTE: these endpoints are all /api/v1/ */

// Endpoint to receive and send back a message and also save messages
router.put('/:uuid', jwtCheck, async (req: Request, res: Response, next: NextFunction) => {
    // // Establishing that the user is logged-in
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).send({ "error": "Missing authentication" });
    }
    const sub = jwtDecode(token)["sub"];

    // Getting trip data to check if trip exists, and to find the members
    let data = null;
    try {
        data = await tripModel.findById(req.params.uuid);
    } catch (error: any) {
        console.error(error);
        return res.status(500).send();
    }
    // Sending a 404 response if the trip does not exist
    if (data === null) {
        return res.status(404).send();
    }

    // Checking if the user is authenticated to access chat history for a trip
    if (!sub || !data["members"].includes(sub)) {
        return res.status(401).send({ "error": "This user is not authorized to access this Trip's data" });
    }

    // Setting up input for OpenAI API
    const userInput: string = req.body["text"];
    const openai = new OpenAI({ apiKey: OPENAI_API_KEY });
    const prevMessages = await messageModel.find({ "sub": sub, "tripUUID": req.params.uuid });

    // Using Promise.all to send 2 requests in parallel, to lower latency
    const promises = [];
    // Sending the query to the OpenAI API
    const experience = req.body["userExperience"];
    promises.push(
        openai.chat.completions.create({
            messages: [
                {
                    "role": "system", "content": `Your name is Travy, and you are a travel recommendation assistant. Your task is to suggest locations to visit based on the destination provided by the user. Whenever you mention a destination, wrap it in brackets like this: [destination]. Please ensure your responses are friendly, engaging, and sound as natural and human-like as possible. Do not mention that you are an AI, even when asked. Here's an example of how you should respond:

                    Example:
                    User: "I'm planning a trip to Paris. Any recommendations?"

                    AI: "Oh, Paris is such a wonderful choice! When you visit [Paris], make sure to check out the iconic [Eiffel Tower]. It's breathtaking, especially at night when it sparkles. Another must-visit is the [Louvre Museum]. It's home to thousands of incredible artworks, including the famous [Mona Lisa]. Don't forget to stroll along the charming streets of [Montmartre] and enjoy a coffee at one of the quaint cafes. Have a fantastic trip!"

                    Now, respond to the following user input:`
                },
                {
                    "role": "user", "content": "These are my travel preferences, as well as other pertinent information: \n"
                        + "Travel frequency: " + experience["travelFrequency"] + ". "
                        + "My age range for activities is: " + experience["ageRange"] + ". "
                        + "Occupation: " + experience["occupation"] + ". "
                        + "I hold the following passports: " + experience["passports"].join(", ") + ". "
                        + "I hold the following visas: " + experience["visas"].join(", ") + ". "
                        + "Connectivity needs: " + experience["connectivityNeeds"] + ". "
                        + "Favourite activities: " + experience["activities"].join(", ") + ". "
                        + "Preferred dining: " + experience["dining"].join(", ") + ". "
                        + "Climate preferences: " + experience["climateAndWeather"].join(", ") + ". "
                        + "I enjoy these cultural influences: " + experience["culture"].join(", ") + ". "
                        + "I mainly speak: " + experience["language"] + ". "
                        + "My health and accessibility needs are: " + experience["healthAndAccessibility"] + ". "
                        + "In terms of safety, I prefer: " + experience["safety"] + ". "
                        + "Travel style preferences: " + experience["travelStyle"].join(", ") + ". "
                        + "Trip duration preference: " + experience["tripDuration"] + ". "
                        + "Transportation preferences: " + experience["transportPreferences"].join(", ") + ". "
                        + "My budget for accomodation is between " + experience["accommodationBudget"]["lo"] + " and " + experience["accommodationBudget"]["hi"] + ". "
                        + "My budget for dining is between " + experience["diningBudget"]["lo"] + " and " + experience["diningBudget"]["hi"] + ". "
                        + "Finally, my budget for activities is between " + experience["activitiesBudget"]["lo"] + " and " + experience["activitiesBudget"]["hi"] + "."
                },
                ...prevMessages.map(message => ({
                    "role": ((message.sender === "user") ? "user" : "assistant") as "user" | "assistant",
                    "content": (message.text === null) ? "" : message.text,
                })),
                { "role": "user", "content": userInput }
            ],
            model: "gpt-4o-mini",
        })
    );
    // Creating instances of MongoDB messageModels to store the new back-and-forth between the user and ChatGPT
    promises.push(
        messageModel.create({
            sub: sub,
            tripUUID: req.params.uuid,
            text: userInput,
            sender: "user",
        })
    );
    const [botMessageRaw, userMessage] = await Promise.all(promises);
    const llmResponse = await messageModel.create({
        sub: sub,
        tripUUID: req.params.uuid,
        text: (botMessageRaw as unknown as OpenAI.Chat.Completions.ChatCompletion).choices[0]["message"]["content"],
        sender: "assistant",
    });

    res.json({
        "messages": [
            ...prevMessages,
            userMessage,
            llmResponse,
        ]
    });
});

// Endpoint to get message history (ie. for when a user revisits the chatbot page)
router.get('/:uuid', jwtCheck, async (req, res, _next) => {
    // // Establishing that the user is logged-in
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).send({ "error": "Missing authentication" });
    }
    const sub = jwtDecode(token)["sub"];

    // Getting trip data to check if trip exists, and to find the members
    let data = null;
    try {
        data = await tripModel.findById(req.params.uuid);
    } catch (error: any) {
        console.error(error);
        return res.status(500).send();
    }
    // Sending a 404 response if the trip does not exist
    if (data === null) {
        return res.status(404).send();
    }

    // Checking if the user is authenticated to access chat history for a trip
    if (!sub || !data["members"].includes(sub)) {
        return res.status(401).send({ "error": "This user is not authorized to access this Trip's data" });
    }

    res.json(await messageModel.find({ "sub": sub, "tripUUID": req.params.uuid }));
});

// Helper function to search MongoDB database for a location given the name
// TODO: determine which entry is the best match, when there are multiple matching documents
const findDestination = async (name: string) => {
    try {
        const destination = await payload.find({
            collection: "destinations",
            where: {
                "properties.name": {
                    like: name,
                }
            }
        });
        if (destination["docs"].length === 0) {
            console.error("area for trip not found: Name = " + name);
            // TODO: query OSM for matching location
        }
        return destination["docs"];
    } catch (error: any) {
        console.error("Error finding destination data for name: " + name + "\nError: " + error)
    }
}

export default router;
