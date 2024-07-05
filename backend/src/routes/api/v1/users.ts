import express, {NextFunction, Request, Response} from "express";
import { userModel } from "../../mongodb/schemas";

const router = express.Router();

/* NOTE: these endpoints are all /api/v1/ */

/* TODO: Set up public/private account setting? Currently returning data as if all accounts were public */
/* GET a user. */
router.get('/:username', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get publicly available information about a user');
  const data = await userModel.findOne({"username": req.url}, "name username image description links interests");
  if (data === null) {
    res.status(404).send();
    return;
  }
  res.json(data);
});

/* GET a user's profile picture. */
router.get('/:username/picture', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get the profile picture of the given username.');
  const data = await userModel.findOne({"username": req.url.split("/")[0]}, "image");
  if (data === null) {
    res.status(404).send();
    return;
  }
  res.json(data);
});

/* GET the authenticated user. */
router.get('/', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get profile information about the currently authenticated user');
  // TODO: implement authentication with passwords, change user Mongoose schema if necessary, and send 401 error code if not authenticated 
  const data = await userModel.findOne({"???": req.get("token")}, "_id name username image description links interests");
  res.json(data);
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
  userModel.create({...req.body}).then(async () => {
    const data = await userModel.findOne({"username": req.body["username"]}, "_id name username image description links interests");
    return res.json(data);
  }).catch(
    // TODO: check which type the error is
    error => res.status(403).send()
  );
});

/* TODO: discuss if based off username or authentication */
/* PUT (update) a user's settings. */
router.put('/:username/settings', async function(req: Request, res: Response, next: NextFunction) {
  // res.send('Update a user\'s settings.');
  const data = await userModel.findOne({"username": req.url.split("/")[0]}, "settings");
  if (data === null) {
    res.status(404).send();
    return;
  }

});

/* TODO: discuss if based off username or authentication */
/* PUT (edit) a user's profile information. */
router.put('/:username', async function(req: Request, res: Response, next: NextFunction) {
  res.send('Edit user profile information');
});

/* TODO: discuss if based off username or authentication */
/* DELETE a user. */
router.delete('/:username', async function(req: Request, res: Response, next: NextFunction) {
  res.send('Update the settings of a user with specified username.');
});

export default router;
