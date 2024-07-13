import express, {NextFunction, Request, Response} from "express";
import { v4 as uuidv4 } from 'uuid';
import { isDeepStrictEqual } from "util";
import { userModel } from "../../mongodb/schemas";

const router = express.Router();

const sampleUser = {

}

/* NOTE: these endpoints are all /api/v1/ */


/* TODO: discuss if based off username or authentication */
/* GET authenticated user settings. */
router.get('/settings', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get settings for a user');
  // TODO: see above here...
  const data = await userModel.findOne({"???": req.get("token")}, "settings");
  res.json(data && data.settings);
});
/* TODO: Set up public/private account setting? Currently returning data as if all accounts were public */
/* GET a user. */
router.get('/:username', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get publicly available information about a user');
  const data = await userModel.findOne({"username": req.url.replace("/", "")}, "name username image description links interests");
  if (data === null) {
    res.status(404).send();
    return;
  }

  let userData = Object(data);
  userData["_doc"]["_id"] = String(userData["_id"]); // Replacing the buffered ID with the actual UUID
  res.json(userData);
});

/* GET a user's profile picture. */
router.get('/:username/picture', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get the profile picture of the given username.');
  const data = await userModel.findOne({"username": req.url.split("/")[1]}, "image");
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
  const data = await userModel.findOne({"???": req.get("token")});
  let userData = Object(data);
  userData["_doc"]["_id"] = String(userData["_id"]);
  res.json(userData);
});

/* POST (create) a new user. */
router.post('/', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Create a new user');
  userModel.create({"_id": uuidv4(), ...req.body}).then(async () => {
    const data = Object(await userModel.findOne({"username": req.body["username"]}, "_id name username image description links interests"));
    data["_doc"]["_id"] = String(data["_id"]);
    return res.json(data);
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

  if (!isSettingEdited(req.body, data["settings"])) {
    res.status(304).send();
    return;
  }

  data["settings"] = {...data["settings"], ...req.body};
  await data.save();
  res.json(data["settings"]);
});

// Helper function to detect if the provided list of settings has any differences to the list in the database
const isSettingEdited = (newSettings: any, originalSettings: any): boolean => {
  for (const prop of ["accountLimitedDeals", "accountNewsletterNotifications", "privateAccount"]) {
    if (newSettings[prop] !== undefined && newSettings[prop] !== originalSettings[prop]) {
      return true
    }
  }
  return false;
}

/* TODO: discuss if based off username or authentication */
/* PUT (edit) a user's profile information. */
router.put('/:username', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Edit user profile information');
  let data = null;
  try {
    data = await userModel.findOne({"username": req.url.replace("/", "")});
  } catch (e) {
    res.status(500).send();
    return;
  }
  if (data === null) {
    res.status(404).send();
    return;
  }

  if (!isUserDataEdited(req.body, data)) {
    res.status(304).send();
    return;
  }

  // Updating various fields in the user data obtained from the database
  if (req.body.hasOwnProperty("image")) {
    data["image"]["picture"] = req.body["image"]["picture"];
    delete req.body.image;
  }
  let userData = Object(data);
  userData = new userModel({...userData["_doc"], ...req.body, _id:userData["_doc"]["_id"]});
  userData.isNew = false;
  await userData.save();
  // Removing "settings", "trips", and "__v" from the final object returned to the frontend
  userData["settings"] = undefined;
  userData["trips"] = undefined;
  userData["__v"] = undefined;
  res.json(userData);
});

// Helper function to detect if the provided set of user data has any differences to the user data in the database
const isUserDataEdited = (current: any, original: any): boolean => {
  for (const setting of ["name", "description", "links", "interests"]) {
    if (current[setting] !== undefined && !isDeepStrictEqual(current[setting], original[setting])) {
      return true
    }
  }
  if (current["image"] !== undefined && current["image"] !== original["image"]["picture"]) {
    return true;
  }
  return false;
}

/* TODO: discuss if based off username or authentication */
/* DELETE a user. */
router.delete('/:username', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Delete a user with specified username.');
  const data = await userModel.findOne({"username": req.url.split("/")[1]}, "settings");
  if (data === null) {
    res.status(404).send();
    return;
  }

  await userModel.deleteOne({"username": req.url.replace("/", "")});
  res.status(204).send();
});

export default router;
