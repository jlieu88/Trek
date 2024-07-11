import express, {NextFunction, Request, Response} from "express";
import { v4 as uuidv4 } from 'uuid';
import { tripModel } from "../../mongodb/schemas";
import { removeFields, stringifyUUID } from "./scripts";

const router = express.Router();

/* NOTE: these endpoints are all /api/v1/

/* GET list of trips. */
router.get('/', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get all the trips associated with the authenticated user');
  // TODO: integrate with Auth0
});

/* GET list of trips associated with a particular user. */
router.get('/:username', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get all the trips associated with a particular username. If auth token provided, more trips will be displayed (depending on privacy).');
  const data = await tripModel.find({"owner": req.params.username}, "_id name desc image");
  if (data === null) {
    res.status(404).send();
    return;
  }

  res.json(data.map(trip => stringifyUUID(trip)));
});

/* GET a particular trip given UUID if authorized. */
router.get('/:uuid', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get detailed trip information for the trip given UUID if user is authorized');
  // TODO: integrate with Auth0
  const data = await tripModel.findById(req.params.uuid)
  if (data === null) {
    res.status(404).send();
    return;
  }

  const tripData = removeFields(data, ["map"]);
  res.json(tripData);
});

/* GET a particular trip's map information given UUID if authorized. */
router.get('/:uuid/map', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get a trip\'s map information given UUID if authorized');
  // TODO: integrate with Auth0
  const data = await tripModel.findById(req.params.uuid, "map")
  if (data === null) {
    res.status(404).send();
    return;
  }

  res.json(data["map"]);
});

/* GET a particular trip's timeline given UUID if authorized. */
router.get('/:uuid/timeline', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get the timeline information for a given trip.');
  // TODO: schema work still in progress
});

/* GET a particular trip's picture given UUID if authorized. */
router.get('/:uuid/picture', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get a trip\'s picture given UUID if authorized');
  // TODO: integrate with Auth0
  const data = await tripModel.findById(req.params.uuid, "map")
  if (data === null) {
    res.status(404).send();
    return;
  }

  res.json(data["image"]);
});

/* POST (create) a new trip under authenticated user. */
router.post('/', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Create a new trip under the authenticated users ownership ');
  // TODO: integrate with Auth0
  const uuid = uuidv4();
  tripModel.create({
    "_id": uuid,
    "url": `http://localhost:5173/trips/${uuid}`,
    // "owner": TODO: add owner in from Auth0 subtoken?
    // "members": [], TODO: add owner as member from Auth0 subtoken?
    ...req.body
  }).then(async () => {
    const data = await tripModel.findById(uuid);
    return res.json(removeFields(data, ["map", "timeline"]));
  });
});

/* PUT (update) a trip's information given uuid and if authorized. */
router.put('/', async function(req: Request, res: Response, next: NextFunction) {
  res.send('Create a new trip under the authenticated users ownership ');
});

/* PUT (update) a trip's map information given uuid and if authorized. */
router.put('/:uuid/map', async function(req: Request, res: Response, next: NextFunction) {
  res.send('Update a trip\'s map information');
});

/* PUT (update) a trip's timeline given uuid and if authorized. */
router.put('/:uuid/timeline', async function(req: Request, res: Response, next: NextFunction) {
  res.send("Update a trip's timeline under the authenticated user's ownership");
});

/* DELETE a trip's information given uuid and if authorized. */
router.delete('/:uuid', async function(req: Request, res: Response, next: NextFunction) {
  res.send('Delete a trip\'s information');
});

export default router;
