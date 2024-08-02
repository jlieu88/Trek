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
import { Feature, FeatureCollection, GeoJsonProperties, Geometry } from "geojson";
import { Destination } from "../../../types/payload-types";
import {determineDestinationType} from "../../../../src/utils/destinations";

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
                    "role": "system",
                    "content": `Your name is Travy, and you are a travel recommendation assistant. Your task is to suggest locations to visit based on the destination provided by the user. Whenever you mention a destination, wrap it in brackets like this: [destination]. Please ensure your responses are friendly, engaging, and sound as natural and human-like as possible. Do not mention that you are an AI, even when asked. Also, do not respond to unrelated, inappropriate, or off-topic messages. Here's an example of how you should respond:

                    Example:
                    User: "I'm planning a trip to Paris. Any recommendations?"

                    AI: "Oh, Paris is such a wonderful choice! When you visit [Paris], make sure to check out the iconic [Eiffel Tower]. It's breathtaking, especially at night when it sparkles. Another must-visit is the [Louvre Museum]. It's home to thousands of incredible artworks, including the famous [Mona Lisa]. Don't forget to stroll along the charming streets of [Montmartre] and enjoy a coffee at one of the quaint cafes. Have a fantastic trip!"`
                },
                {
                    "role": "system", "content": "Here are the travel preferences of the user, as well as some other pertinent information about them: \n"
                        + "Travel frequency: " + experience["travelFrequency"] + "; "
                        + "age range for activities: " + experience["ageRange"] + "; "
                        + "occupation: " + experience["occupation"] + "; "
                        + "passports held: " + experience["passports"].join(", ") + "; "
                        + "visas held: " + experience["visas"].join(", ") + "; "
                        + "connectivity needs: " + experience["connectivityNeeds"] + "; "
                        + "favourite activities: " + experience["activities"].join(", ") + "; "
                        + "preferred dining: " + experience["dining"].join(", ") + "; "
                        + "climate preferences: " + experience["climateAndWeather"].join(", ") + "; "
                        + "preferred cultural influences: " + experience["culture"].join(", ") + "; "
                        + "main language of fluency: " + experience["language"] + "; "
                        + "health and accessibility needs are: " + experience["healthAndAccessibility"] + "; "
                        + "safety preferences: " + experience["safety"] + "; "
                        + "travel style preferences: " + experience["travelStyle"].join(", ") + "; "
                        + "trip duration preference: " + experience["tripDuration"] + "; "
                        + "transportation preferences: " + experience["transportPreferences"].join(", ") + "; "
                        + "accomodation budget: between " + experience["accommodationBudget"]["lo"] + " and " + experience["accommodationBudget"]["hi"] + "; "
                        + "dining budget: between " + experience["diningBudget"]["lo"] + " and " + experience["diningBudget"]["hi"] + "; "
                        + "budget for activities: between " + experience["activitiesBudget"]["lo"] + " and " + experience["activitiesBudget"]["hi"] + "."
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
            "sub": sub,
            "tripUUID": req.params.uuid,
            "text": userInput,
            "sender": "user",
        })
    );
    const [botMessageRaw, userMessage] = await Promise.all(promises);

    // Detecting if the message contains any destinations
    const textResponse = (botMessageRaw as unknown as OpenAI.Chat.Completions.ChatCompletion).choices[0]["message"]["content"];
    const llmResponseObject: {[key: string]: any} = {
        "sub": sub,
        "tripUUID": req.params.uuid,
        "text": textResponse,
        "sender": "assistant",
    };
    const locations = findTextBetweenBrackets((textResponse !== null) ? textResponse : "");
    // Mapping all destination names to destination objects
    if (locations.length > 0) {
        const promises = [];
        for (const loc in locations) {
            promises.push(findDestination(loc));
        }
        const result = await Promise.all(promises);
        // console.log("result");
        llmResponseObject["destinations"] = result;
    }
    const llmResponse = await messageModel.create(llmResponseObject);
    console.log(llmResponse);
    res.json({
        "messages": [
            ...prevMessages,
            userMessage,
            llmResponse,
        ]
    });
});

// Endpoint to get message history (ie. for when a user revisits the chatbot page)
// TODO: on the frontend, this needs to be marked as "already streamed" hence
// we should not stream it again...
router.get('/:uuid', jwtCheck, async (req, res, _next) => {
    // Establishing that the user is logged-in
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

// Helper function to find all the text between square brackets in a string, and return it in the form of an array
const findTextBetweenBrackets = (message: string): string[] => {
    // Use a regular expression to match text between square brackets
    const regex = /\[([^\]]+)\]/g;
    const matches = [];
    let match;
  
    // Loop through all matches in the input string
    while ((match = regex.exec(message)) !== null) {
      matches.push(match[1]);
    }
  
    return matches;
};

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
            // Querying OSM for locations matching the name, when there are no corresponding destinations in MongoDB
            const photonData = await photonGeocode(name); // calls photonGeocode
            // {
            //     id: String(feature.properties?.osm_id),
            //     type: 'Feature',
            //     place_name: `${feature.properties?.name}`,
            //     geometry: feature.geometry.coordinates,
            //     center: feature.geometry.coordinates,
            //     text: "hello world",
            //     properties: feature.properties
            // }
            const createdDestination = await mapPhotonToDestination(photonData); // maps photon return payload into our destination

            // const createdDestination = await payload.create({
            //     collection: 'destinations',
            //     data: destinationData,
            // });
            // console.log("!!! created destination is");
            // console.log(createdDestination);
            // console.log("!!!");
            return createdDestination;
        } else {
            return destination["docs"][0];
        }
    } catch (error: any) {
        console.error("Error finding destination data for name: " + name + "\nError: " + error)
    }
};

const photonGeocode = (searchInput: string): Promise<Feature<Geometry, Destination>[]> => {
    return new Promise((resolve) => {
        const query = `https://photon.komoot.io/api/?q=${searchInput}&limit=1`;

        console.log(`our query is ${query}`);

        fetch(query)
            .then(async (response) => {
                if(!response.ok) {
                    throw new Error();
                }

                return response.json()
            })
            .then(data => {
                const photonFeatures = data.features;
                // console.log(photonFeatures);
                const newData = photonFeatures.map((feature: Feature) => {
                    if (feature.geometry.type === "Point") {
                        return {
                            id: String(feature.properties?.osm_id),
                            type: "Feature",
                            place_name: `${feature.properties?.name}`,
                            geometry: {
                                type: "Point",
                                coordinates: feature.geometry.coordinates
                            },
                            center: feature.geometry.coordinates,
                            properties: feature.properties
                        };
                    }
                    return feature;
                });
                // console.log(newData);
                resolve(newData);
            })
            .catch(error => {
                console.error("Error: ", error);
                return resolve([]);
            });
    });
};

// Function to map Photon API response to Payload CMS schema
async function mapPhotonToDestination(photonData: any[]) {
    // console.log(" -- PHOTON DATA -- ");
    // console.log(photonData);
    // console.log(" ----------------- ")
    if (!photonData || photonData.length === 0) {
        throw new Error('Invalid Photon data');
    }

    const feature = photonData[0];
// const createdDestination = await payload.create({
//     collection: 'destinations',
//     data: destinationData,
// });

    return await payload.create<'destinations'>({
        collection: 'destinations',
        data: {
            type: feature.type,
            geometry: feature.geometry,
            properties: {
                osm_id: feature.id,
                osm_type: feature.properties?.osm_type,
                name: feature.properties?.name,
                // display_name: feature.properties?.display_name || feature.properties?.name,
                destination_type: determineDestinationType(feature.properties?.osm_type, ""), // or map it accordingly
                address: feature.properties?.address,
                mapbox_id: feature.properties?.mapbox_id,
                wikidata_id: feature.properties?.wikidata_id,
                geonames_id: feature.properties?.geonames_id,
                // wikipedia: feature.properties?.wikipedia,
                wikipedia_url: feature.properties?.wikipedia_url,
                description: feature.properties?.description,
                main_photo: feature.properties?.main_photo,
                poi_category: feature.properties?.poi_category,
                timezone: feature.properties?.timezone,
                bbox: {
                    min_latitude: feature.properties?.bbox ? feature.properties.bbox[1] : undefined,
                    min_longitude: feature.properties?.bbox ? feature.properties.bbox[0] : undefined,
                    max_latitude: feature.properties?.bbox ? feature.properties.bbox[3] : undefined,
                    max_longitude: feature.properties?.bbox ? feature.properties.bbox[2] : undefined,
                },
            }
        }
    });
}

export default router;
