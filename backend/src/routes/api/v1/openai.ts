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

const jwtCheck = auth({
  audience: process.env.API_AUDIENCE,
  issuerBaseURL: process.env.ISSUER_BASE_URL,
  tokenSigningAlg: 'RS256'
});

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

/* NOTE: these endpoints are all /api/v1/ */

// Endpoint to receive and send back a message and also save messages
router.put('/:uuid', jwtCheck, async (req, res) => {
    // // Establishing that the user is logged-in
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).send({"error": "Missing authentication"});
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
        return res.status(401).send({"error": "This user is not authorized to access this Trip's data"});
    }

    // Setting up input for OpenAI API
    const userInput: string = req.body["text"];
    const openai = new OpenAI({apiKey: OPENAI_API_KEY});
    const prevMessages = await messageModel.find({"sub": sub, "tripUUID": req.params.uuid});

    // Using Promise.all to send 2 requests in parallel, to lower latency
    const promises = [];
    // Sending the query to the OpenAI API
    const experience = req.body["userExperience"];
    promises.push(
        openai.chat.completions.create({
            messages: [
                { "role": "system", "content": "You are a helpful assistant, named Travy. You are a travel assistant, responsible for providing budget-friendly travel suggestions, as well as insights into local trends and other tips. Whenever you mention a (Vancouver)" },
                { "role": "user", "content": "These are my travel preferences and other pertinent information: \n" 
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
                    + "Travel styl preferences: " + experience["travelStyle"].join(", ") + ". "
                    + "Trip duration preference: " + experience["tripDuration"] + ". "
                    + "Transport preferences: " + experience["transportPreferences"].join(", ") + ". "
                    + "Budget for accomodation is between " + experience["accommodationBudget"]["lo"] + " and " + experience["accommodationBudget"]["high"] + ". "
                    + ""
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

    res.json({"messages": [
        ...prevMessages,
        userMessage,
        llmResponse,
    ]});
});

// Endpoint to get message history
router.get('/:uuid', jwtCheck, async (req, res, _next) => {
    // // Establishing that the user is logged-in
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).send({"error": "Missing authentication"});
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
        return res.status(401).send({"error": "This user is not authorized to access this Trip's data"});
    }

    res.json(await messageModel.find({"sub": sub, "tripUUID": req.params.uuid}));
});

export default router;
