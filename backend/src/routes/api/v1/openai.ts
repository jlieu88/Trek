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
import {determineDestinationType, getTimezone} from "../../../../src/utils/destinations";
import {Where} from "payload/types";
import {downloadImageFromWikipedia} from "../../../utils/wikipedia";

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
    const countrycode = "US";
    // Mapping all destination names to destination objects
    if (locations.length > 0) {
        const promises = [];
        for (const loc of locations) {
            promises.push(findDestination(loc, countrycode));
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
const findDestination = async (name: string, countrycode: string) => {
    try {
        const nominatimQuery = `https://nominatim.openstreetmap.org/search?q=${name}&format=json&extratags=1&accept-language=en&countrycodes=${countrycode}`
            // [
            // {
            //     "place_id": 239664601,
            //     "licence": "Data © OpenStreetMap contributors, ODbL 1.0. http://osm.org/copyright",
            //     "osm_type": "relation",
            //     "osm_id": 270056,
            //     "lat": "35.000074",
            //     "lon": "104.999927",
            //     "class": "boundary",
            //     "type": "administrative",
            //     "place_rank": 4,
            //     "importance": 0.931093451439313,
            //     "addresstype": "country",
            //     "name": "China",
            //     "display_name": "China",
            //     "extratags": {
            //         "flag": "http://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_the_People%27s_Republic_of_China.svg",
            //         "sqkm": "9598095",
            //         "place": "country",
            //         "gns:DSG": "PCLI",
            //         "gns:UFI": "-1900673",
            //         "gns:UNI": "-2618136",
            //         "website": "https://www.gov.cn",
            //         "gns:ADM1": "00",
            //         "wikidata": "Q148",
            //         "wikipedia": "zh:中华人民共和国",
            //         "population": "1425671352",
            //         "source:sqkm": "wikipedia",
            //         "capital_city": "Beijing",
            //         "linked_place": "country",
            //         "population:date": "2023-07-01",
            //         "ISO3166-1:alpha2": "CN",
            //         "ISO3166-1:alpha3": "CHN",
            //         "default_language": "zh",
            //         "ISO3166-1:numeric": "156",
            //         "country_code_fips": "CH",
            //         "source:population": "https://en.wikipedia.org/wiki/List_of_countries_by_population_(United_Nations)"
            //     },
            //     "boundingbox": [
            //         "8.6650385",
            //         "53.5608154",
            //         "73.4997347",
            //         "134.7754563"
            //     ]
            // }
            // ]
        console.log(" -- NAME -- ");
        console.log(name);
        // const destination = await payload.find({
        //     collection: "destinations",
        //     where: {
        //         "properties.id": {
        //             like: name,
        //         }
        //     }
        // });
        const response = await fetch(query);
        if(!response.ok) {
            throw new Error();
        }
        const data = await response.json();

        const photonFeatures = data.features;
        // newData is array of {osm_id, osm_type} pair objects
        let newData = photonFeatures.map((feature: Feature) => {
            if (feature.geometry.type === "Point") {
                return {
                    osm_id: String(feature.properties?.osm_id),
                    osm_type: String(feature.properties?.osm_type)
                };
            }
        });
        let temp = [];
        for (const item of newData) {
            temp.push(await upsertDestinationHelper(item.osm_id, item.osm_type));
        }
        newData = temp;
        console.log(newData);

        return newData;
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
async function upsertDestinationHelper(osm_id: string, osm_type: string): Promise<any> {

    console.log("Hello World");
    osm_type = osm_type.toLowerCase();

    const query: Where = {
        and: [
            {
                'properties.osm_id': {
                    equals: osm_id
                },
            },
            {
                'properties.osm_type': {
                    equals: osm_type
                }
            }
        ]
    }


    const destination = await payload.find<'destinations'>({
        collection: 'destinations',
        where: query
    });

    if ((destination.docs as any).length > 0) {
        console.log("Area found in DB");
        console.log(destination.docs.length);
        return destination.docs[0];
    }

    console.log("Area not found in DB, looking up in OSM");

    /** Look up Area Details in OSM (nominatim) if not found */
    const nominatimResult = await fetch(`https://nominatim.openstreetmap.org/lookup?osm_ids=${osm_type}${osm_id}&format=json&extratags=1&accept-language=en`);
    const features = await nominatimResult.json();

    if (features.length === 0) {
        console.log("Area not found in OSM");
        throw new Error("Area not found in OSM");
    }

    const feature = features[0];

    console.log("Area found in OSM");

    /** Look up Timezone and Download Photo */
    const [timezone, photoId] = await Promise.all([
        getTimezone(feature.lat, feature.lon).catch(error => {
            console.error('Error getting timezone:', error);
            return undefined;
        }),
        downloadImageFromWikipedia(feature.name).catch(error => {
            console.error('Error downloading image from Wikipedia:', error);
            return undefined;
        })
    ]);

    /** Create Area in DB if not found */
    const newDestination = await payload.create<'destinations'>({
        collection: 'destinations',
        data: {
            type: 'Feature',
            geometry: {
                type: 'Point',
                coordinates: [feature.lon, feature.lat]
            },
            properties: {
                osm_id: osm_id,
                osm_type: osm_type,
                wikidata_id: feature.extratags?.wikidata,
                wikipedia: feature.extratags?.wikipedia,
                destination_type: determineDestinationType(feature.class, feature.type),
                name: feature.name || feature.display_name,
                display_name: feature.display_name,
                ... (photoId && {
                    main_photo: photoId
                }),
                ...(timezone && {
                    timezone: timezone
                }),
                ...(feature.boundingbox && {
                    bbox: {
                        min_latitude: feature.boundingbox[0],
                        max_latitude: feature.boundingbox[1],
                        min_longitude: feature.boundingbox[2],
                        max_longitude: feature.boundingbox[3]
                    }
                })
            }
        }
    });

    console.log("Area created in DB");

    return newDestination;
}

export default router;
