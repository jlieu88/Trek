import express, {NextFunction, Request, Response} from "express";
import { v4 as uuidv4 } from 'uuid';
import { userModel } from "../../mongodb/schemas";
import { isEdited, stringifyUUID } from "./scripts";
import { isDeepStrictEqual } from "util";

const router = express.Router();

/* NOTE: these endpoints are all /api/v1/ */

/* GET a user. */
router.get('/:username', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get publicly available information about a user');
  const data = await userModel.findOne({"username": req.params.username}, "name username image description links interests settings");
  if (data === null) {
    res.status(404).send();
    return;
  }

  let userData = stringifyUUID(data);
  // Removing all fields other than "name", "username", and "image" if the user account is private
  if (data["settings"]["privateAccount"]) {
    userData["description"] = undefined;
    userData["links"] = undefined;
    userData["interests"] = undefined;
  }
  userData["settings"] = undefined;
  res.json(userData);
});

/* GET a user's profile picture. */
router.get('/:username/picture', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get the profile picture of the given username.');
  const data = await userModel.findOne({"username": req.params.username}, "image");
  if (data === null) {
    res.status(404).send();
    return;
  }

  res.json(data["image"]);
});

/* GET the authenticated user. */
router.get('/', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get profile information about the currently authenticated user');
  // TODO: implement authentication with passwords, change user Mongoose schema if necessary, and send 401 error code if not authenticated 
  const data = await userModel.findOne({"???": req.get("token")}, "_id name username image description links interests");

  let userData = Object(data);
  userData["_doc"]["_id"] = String(userData["_id"]);
  res.json(userData);
});

/* TODO: discuss if based off username or authentication */
/* GET authenticated user settings. */
router.get('/settings', async function(req: Request, res: Response, next: NextFunction) {
  res.send('Get the profile picture of the given username.');
  // TODO: see above here...
  const data = await userModel.findOne({"???": req.get("token")}, "settings");
  res.json(data);
});

/* POST (create) a new user. */
router.post('/', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Create a new user');
  userModel.create({"_id": uuidv4(), ...req.body}).then(async () => {
    const data = Object(await userModel.findOne({"username": req.body["username"]}, "_id name username image description links interests"));
    return res.json(stringifyUUID(data));
  }).catch(error => {
    console.log(error);
    return res.status(403).send();
  });
});

/* TODO: discuss if based off username or authentication */
/* PUT (update) a user's settings. */
router.put('/:username/settings', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Update a user\'s settings.');
  const data = await userModel.findOne({"username": req.params.username}, "settings");
  if (data === null) {
    res.status(404).send();
    return;
  }

  // Checking if the provided list of settings has any differences to the list in the database
  if (!isEdited(req.body, data["settings"], ["accountLimitedDeals", "accountNewsletterNotifications", "privateAccount"])) {
    res.status(304).send();
    return;
  }

  data["settings"] = {...data["settings"], ...req.body};
  await data.save();
  res.json(data["settings"]);
});

/* TODO: discuss if based off username or authentication */
/* PUT (edit) a user's profile information. */
router.put('/:username', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Edit user profile information');
  const data = await userModel.findOne({"username": req.params.username});
  if (data === null) {
    res.status(404).send();
    return;
  }

  // Checking if the provided list of user data has any differences to the list in the database
  let userData = stringifyUUID(data);
  if (!isEdited(req.body, userData, ["name", "description", "links", "interests"]) 
    && (req.body["image"] === undefined || isDeepStrictEqual(req.body["image"], userData["image"]["source"]))) {
    res.status(304).send();
    return;
  }

  // Updating various fields in the user data obtained from the database
  const tempImage = req.body["image"];
  req.body["image"] = undefined;
  userData = new userModel({...userData, ...req.body});
  userData.isNew = false;
  userData["image"]["source"] = tempImage || userData["image"]["source"];
  await userData.save();

  // Removing "settings", "trips", and "__v" from the final object returned to the frontend
  userData = stringifyUUID(userData);
  userData["settings"] = undefined;
  userData["trips"] = undefined;
  userData["__v"] = undefined;
  res.json(userData);
});

/* TODO: discuss if based off username or authentication */
/* DELETE a user. */
router.delete('/:username', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Delete a user with specified username.');
  const data = await userModel.findOne({"username": req.params.username}, "settings");
  if (data === null) {
    res.status(404).send();
    return;
  }

  await userModel.deleteOne({"username": req.params.username});
  res.status(204).send();
});

export default router;
