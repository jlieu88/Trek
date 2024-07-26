import payload from "payload";
import { Trip } from "../../../types/tripTypes";
import { S3FileModel } from "../../mongodb/schemas/s3FileModel";
import { isDeepStrictEqual } from "util";

// Function to detect if any of the provided props in "newData" have a different value than those in "originalData"
export const isEdited = (newData: any, originalData: any, fields: string[]): boolean => {
    for (const prop of fields) {
        if (newData[prop] !== undefined && !isEqual(newData[prop], originalData[prop])) {
            return true;
        }
    }
    return false;
};

// Helper function for object and array equality
const isEqual = (newData: any, originalData: any): boolean => {
    try {
        if (Array.isArray(newData) && Array.isArray(originalData)) {
            for (let i = 0; i < Math.max(newData.length, originalData.length); i++) {
                // Recursive call if array elements are objects
                if (typeof newData[i] === "object" && !isEqual(newData[i], originalData[i])) {
                    return false;
                }
            }
            return true;
        } else if (typeof newData === "object") {
            for (const prop of Object.keys(newData)) {
                // Recursive call over all properties if data is an object
                if (!isEqual(reduceMongoObject(newData)[prop], reduceMongoObject(originalData)[prop])) {
                    return false;
                }
            }
            return true;
        } else {
            return isDeepStrictEqual(reduceMongoObject(newData), reduceMongoObject(originalData));
        }
    } catch (error: any) {
        // Handling any unexpected errors to prevent the backend from crashing
        console.error("Unexpected error when checking object equality: " + error);
        return false;
    }
};

// Helper function to convert MongoDB objects into normal JS objects, if the input is a MongoDB object
const reduceMongoObject = (data: any): any => {
    if ({...data}.hasOwnProperty("_doc")) {
        return {...data}.hasOwnProperty("_doc");
    }
    return data;
};

// Function to turn UUID field from buffer object to a string
export const stringifyUUID = (data: any): any => {
    if (data === null) {
        return null;
    }
    let toReturn = Object(data);
    toReturn["_doc"]["_id"] = String(toReturn["_id"]);
    return toReturn["_doc"];
};

// Function to remove fields from a retrieved model, for the purpose of limiting data sent by the endpoint
export const removeFields = (data: any, fields: string[]): any => {
    let toReturn = stringifyUUID(data);
    for (const prop of fields) {
        delete toReturn[prop];
    }
    return toReturn;
}

// Function to process trip data from MongoDB for use in frontend
export const formatTrips = async (data: any): Promise<any> => {
    try {
        // Replacing the "mainImage" field with the corresponding URL
        const mainImage: any = await S3FileModel.findById(data["mainImage"]);
        if (mainImage === null) {
            console.error("mainImage for trip not found: ObjectID = " + data["mainImage"]);
        } else {
            data["mainImage"] = mainImage["url"];
        }

        // Replacing each ObjectID in the "photos" field with their corresponding S3Files' URLs
        const photos = [];
        for (const objectid of data["photos"]) {
            const photo = await S3FileModel.findById(objectid);
            if (photo === null) {
                console.error("photo for trip not found: ObjectID = " + objectid);
            } else {
                photos.push(photo["url"]);
            }
        }
        data["photos"] = photos;

        // Returning early if the "areas" field doesn't exist
        if (!data.hasOwnProperty("areas")) {
            return data;
        }

        // Replacing each ObjectID in the "areas" field with the corresponding Destination's name
        const areas = [];
        for (const objectid of data["areas"]) {
            const destination: any = await payload.findByID({
                collection: "Destinations",
                id: objectid
            });
            if (destination === null) {
                console.error("area for trip not found: ObjectID = " + objectid);
            } else {
                areas.push(destination.properties?.name);
            }
        }
        data["areas"] = areas;
    } catch (error: any) {
        console.error("Error processing trip data for response: " + error);
    }

    return data;
};

// Function to process user data from MongoDB for use in frontend
export const formatUsers = async (data: any): Promise<any> => {
    try {
        // Replacing the "uploadedProfilePicture" field with the corresponding URL
        if (data.hasOwnProperty("uploadedProfilePicture")) {
            const uploadedProfilePicture: any = await S3FileModel.findById(data["uploadedProfilePicture"]);
            if (uploadedProfilePicture === null) {
                console.error("uploadedProfilePicture for user not found: ObjectID = " + data["mainImage"]);
            } else {
                data["uploadedProfilePicture"] = uploadedProfilePicture["url"];
            }
        }
    } catch (error: any) {
        console.error("Error processing user data for response: " + error);
    }

    return data;
};
