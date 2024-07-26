import express, {NextFunction, Request, Response} from "express";
import { v4 as uuidv4 } from 'uuid';
import { tripModel } from "../../mongodb/schemas/tripModel";
import {S3FileModel} from "../../mongodb/schemas/s3FileModel";
import { userModel } from "../../mongodb/schemas/userModel";
import { upload } from "../../../middlewares/s3";
import { formatTrips, isEdited, removeFields, stringifyUUID } from "./scripts";
import cors from "cors";
const { auth } = require('express-oauth2-jwt-bearer');
require('dotenv').config();
import mongoose from "mongoose";
const router = express.Router();

const jwtCheck = auth({
  audience: process.env.API_AUDIENCE,
  issuerBaseURL: process.env.ISSUER_BASE_URL,
  tokenSigningAlg: 'RS256'
});

router.use(cors());

/* NOTE: these endpoints are all /api/v1/ */

// TODO: TEMPORARY S3 FILE ENDPOINT UNTIL IT IS ELABORATED ON MORE
router.get('/s3/:key', async function(req, res, _next) {
  let data = null;
  try {
    data = await S3FileModel.findOne({key: req.params.key});
  } catch (error: any) {
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  res.json(data);
});

/* GET list of trips. */
// TODO migrate to users.ts
router.get('/', jwtCheck, async function(req: Request, res: Response, next: NextFunction) {
  console.log("Attempting to get list of tripsasdjaksdjklas");
  const payload = (req as any).auth.payload;
  const sub = payload.sub;
  try {
    if(!sub) {
      return res.status(400).json({error: {message: "The sub token is missing!"}});
    }
    let user = await userModel.findOne({"sub": sub});
    if(!user?.trips) {
      return res.status(404).json({error: {message:"There are no trips found for this user"}});
    }
    // console.log(JSON.stringify(user));
    const tripUUIDS: string[] = user?.trips ?? [];
    const basicTrips = [];
    for (const uuid of tripUUIDS) {
      const trip = stringifyUUID(await tripModel.findById(uuid, 'name mainImage photos desc'));
      if (trip) basicTrips.push(await formatTrips(trip));
    }

    console.log("BASIC TRIPS ====================")
    console.log(basicTrips);
    return res.json(basicTrips);
  } catch (error) {
    return res.status(500).send("Error occurred: " + error);
  }
  // res.send('Get all the trips associated with the authenticated user');
  // TODO: integrate with Auth0
  return res.status(404).send();
});


async function returnTripIfPublic(req: Request, res: Response, next: NextFunction) {
  let data = null;
  try {
  const uuid = new mongoose.Types.UUID(req.params.uuid);
  data = await tripModel.findById(uuid);
  } catch (error: any) {
    console.error("Error in getting trip by id:");
    console.error(error);
    return res.status(500).send();
  }

  if (data === null) {
    return res.status(400).send();
  }

  if (!data.private) {
    return res.json(removeFields(data, ["trip_items", "__v"]));
  } else {
    return jwtCheck(req, res, next);
  }

}

/* GET a particular trip given UUID if authorized. */
router.get('/:uuid', returnTripIfPublic, async function(req: Request, res: Response, _next: NextFunction) {
  // TODO: properly type this in the future
  const payload = (req as any).auth.payload;
  console.log("In UUID get call")
  console.log("jwtcheck is " + jwtCheck);
  const sub = payload.sub;
  let data = null;
  try {
    let uuid = new mongoose.Types.UUID(req.params.uuid);
    data = await tripModel.findById(uuid);

  } catch (error: any) {
    console.error("Error in getting trip by UUID:");
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  if (data.owner !== sub && !data.members.includes(sub)) {
    return res.status(401).send();
  }

  res.json(await formatTrips(removeFields(data, ["trip_items", "__v"])));
});

/* GET a particular trip's itinerary information (ie. trip_items) given UUID if authorized. */
router.get('/:uuid/trip_items', async function(req: Request, res: Response, _next: NextFunction) {
  // TODO: integrate with Auth0
  let data = null;
  try {
    data = await tripModel.findById(req.params.uuid, "trip_items");
  } catch (error: any) {
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  res.json(data["trip_items"]);
});

/* GET a particular trip's picture given UUID if authorized. */
router.get('/:uuid/picture', async function(req: Request, res: Response, _next: NextFunction) {
  // TODO: integrate with Auth0
  let data = null;
  try {
    data = await tripModel.findById(req.params.uuid, "image photokeys");
  } catch (error: any) {
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  res.json(await formatTrips(stringifyUUID(data)));
});

/* POST (create) a new trip under authenticated user. */
router.post('/', upload.single("mainImage"), async function(req: Request, res: Response, _next: NextFunction) {
  // res.send('Create a new trip under the authenticated users ownership ');
  // TODO: integrate with Auth0
  const uuid = uuidv4();
  let data = null;
  try {
    let mainImage: any;
    if (req.body["mainImage"] !== undefined) {
      // Creating a new S3File corresponding to the path to the saved image
      mainImage = await S3FileModel.create({
        "key": (req.file as Express.MulterS3.File)?.key,
        "bucket": (req.file as Express.MulterS3.File)?.bucket,
        "url": (req.file as Express.MulterS3.File)?.location,
        "uploaded_by": "0", // TODO: Get user UUID from Auth0?
        "uploaded_at": Date.now(),
      });
    }

    data = await tripModel.create({
      "_id": uuid,
      "url": `http://localhost:5173/trips/${uuid}`,
      "owner": "hello", // TODO: add owner in from Auth0 subtoken?
      "members": ["hello"], // TODO: add owner as member from Auth0 subtoken?
      ...req.body,
      "mainImage": (mainImage !== undefined) ? mainImage["_id"] : undefined,
    });
  } catch (error: any) {
    console.error(error);
    res.status(400).send();
    return;
  }

  return res.json(await formatTrips(removeFields(data, ["trip_items", "__v"])));
});

/* PUT (update) a trip's itinerary information given uuid and if authorized. */
router.put('/:uuid/trip_items', async function(req: Request, res: Response, _next: NextFunction) {
  // TODO: implement alongside sockets?
  let data = null;
  try {
    data = await tripModel.findById(req.params.uuid, "trip_items");
  } catch (error: any) {
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  // Checking if the provided trip items have any differences to the list in the database
  if (!isEdited(req.body, data, ["trip_items"])) {
    res.status(304).send();
    return;
  }

  data["trip_items"] = { ...data["trip_items"], ...req.body["trip_items"] };
  try {
    await data.save();
  } catch (error: any) {
    console.error(error);
    res.status(400).send();
    return;
  }

  res.json(data["trip_items"]);
});

/* PUT (update) a trip's budget information given uuid and if authorized. */
router.put('/:uuid/budget', async function(req: Request, res: Response, _next: NextFunction) {
  // TODO: implement alongside sockets?
  let data = null;
  try {
    data = await tripModel.findById(req.params.uuid, "budget");
  } catch (error: any) {
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  // Checking if the provided budget has any differences to the list in the database
  if (!isEdited(req.body, data, ["budget"])) {
    res.status(304).send();
    return;
  }

  data["budget"] = { ...data["budget"], ...req.body["budget"] };
  try {
    await data.save();
  } catch (error: any) {
    console.error(error);
    res.status(400).send();
    return;
  }

  res.json(data["budget"]);
});

/* PUT (update) a trip's management settings given uuid and if authorized. */
router.put('/:uuid/management', async function(req: Request, res: Response, _next: NextFunction) {
  let data = null;
  try {
    data = await tripModel.findById(req.params.uuid, "owner members private");
  } catch (error: any) {
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  // Checking if the provided list of settings has any differences to the list in the database
  if (!isEdited(req.body, data, ["owner", "members", "private"])) {
    res.status(304).send();
    return;
  }

  data = { ...data, ...req.body };
  try {
    await data.save();
  } catch (error: any) {
    console.error(error);
    res.status(400).send();
    return;
  }

  res.json(stringifyUUID(data));
});

/* PUT (update) a trip's picture fields given uuid and if authorized. */
// Expects a field "mainImage" in the request body with the file data
router.put("/:uuid/picture", upload.single("mainImage"), async function(req: Request, res: Response, _next: NextFunction) {
  let data = null;
  try {
    data = await tripModel.findById(req.params.uuid, "mainImage");
  } catch (error: any) {
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  // Creating a new S3File corresponding to the path to the saved image
  const mainImage: any = await S3FileModel.create({
    "key": (req.file as Express.MulterS3.File)?.key,
    "bucket": (req.file as Express.MulterS3.File)?.bucket,
    "url": (req.file as Express.MulterS3.File)?.location,
    "uploaded_by": "0", // TODO: Get user UUID from Auth0?
    "uploaded_at": Date.now(),
  });
  
  data = {
    ...data, 
    "mainImage": mainImage["_id"],
    // TODO: add method to delete old photos or add new photos for the "photos" field
  };
  try {
    await data.save();
  } catch (error: any) {
    console.error(error);
    res.status(400).send();
    return;
  }

  // res.json(await formatTrips(stringifyUUID(data)));
  res.status(200).send();
});

/* PUT (update) a trip's information given uuid and if authorized. */
router.put('/:uuid', async function(req: Request, res: Response, _next: NextFunction) {
  let data = null;
  try {
    data = await tripModel.findById(req.params.uuid);
  } catch (error: any) {
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  // Checking if the provided list of fields has any differences compared to the trip from the database
  let tripData = stringifyUUID(data);
  if (!isEdited(req.body, tripData, ["name", "desc", "dest", "areas", "expenditures", "date", "todo", "image", "photoKeys"])) {
    res.status(304).send();
    return;
  }

  // Updating the trip in the database
  tripData = new tripModel({
    date: {
      start: new Date(req.body.date.start * 1000),
      end: new Date(req.body.date.end * 1000)
    },
    ...tripData,
    ...req.body
  });
  tripData.isNew = false;
  try {
    await tripData.save();
  } catch (error: any) {
    console.error(error);
    res.status(400).send();
    return;
  }

  // Removing the "trip_items", "owner", and other unchanged fields before responding with the trip data
  res.json(removeFields(tripData, ["budget", "owner", "members", "private", "trip_items", "__v"]))
});

/* DELETE a trip's information given uuid and if authorized. */
router.delete('/:uuid', async function(req: Request, res: Response, _next: NextFunction) {
  // res.send('Delete a trip\'s information');
  let data = null;
  try {
    data = await tripModel.findById(req.params.uuid);
  } catch (error: any) {
    console.error(error);
    res.status(500).send();
    return;
  }

  if (data === null) {
    res.status(404).send();
    return;
  }

  await tripModel.deleteOne({"_id": req.params.uuid});
  res.status(204).send();
});

export default router;
