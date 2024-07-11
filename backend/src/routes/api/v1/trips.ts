import express, {NextFunction, Request, Response} from "express";

const router = express.Router();

/* NOTE: these endpoints are all /api/v1/

/* GET list of trips. */
router.get('/', function(req: Request, res: Response, next: NextFunction) {
  res.send('Get all the trips associated with the authenticated user');
});

/* GET list of trips associated with a particular user. */
router.get('/username/:username', function(req: Request, res: Response, next: NextFunction) {
  res.send('Get all the trips associated with a particular username. If auth token provided, more trips will be displayed (depending on privacy).');
});

const defaultTrip = {
  tripName: 'Graduation Trip',
  tripDescription: 'Graduation trip to LA and Vegas with friends and colleagues.',
  tripDestination: 'LA and Vegas',
  tripDateRange: '',
  tripBudget: { low: '', high: '' },
  tripImageStore: ['https://media.tacdn.com/media/attractions-splice-spp-674x446/07/71/39/f1.jpg'],
  tripTravellers: [],
  tripTodoList: [
    'Stay at X hotel for 3 days',
    'Visit Y memorial and check out the gift shop',
    'Be present at Z during an alien invasion',
    'Run from said aliens',
    'Submit a pull request once you are done'
  ],
  // TODO move to tripMapReducer?
  tripNotes: '<h3>Trip details</h3><br /><p>This is where I go into detail about all the fun we are going to have, etc.</p>',
  tripLocations: [
    {
      title: 'ICICS Building',
      address: '2366 Main Mall, Vancouver, BC V6T 1Z4',
      date: {start: 1679716640000, end: 1679719640000},
      transportation: {
        type: 'bus',
        distance: 2,
        time: 5,
        cost: 10
      }
    }
  ]
};

/* GET a particular trip given UUID if authorized. */
router.get('/uuid/:uuid', function(req: Request, res: Response, next: NextFunction) {
  // res.send('Get detailed trip information for the trip given UUID if user is authorized');
  res.send({...defaultTrip});
});

/* GET a particular trip's map information given UUID if authorized. */
router.get('/:uuid/map', function(req: Request, res: Response, next: NextFunction) {
  res.send('Get a trip\'s map information given UUID if authorized');
});

/* GET a particular trip's timeline given UUID if authorized. */
router.get('/:uuid/timeline', function(req: Request, res: Response, next: NextFunction) {
  res.send('Get the timeline information for a given trip.');
});

/* GET a particular trip's picture given UUID if authorized. */
router.get('/:uuid/picture', function(req: Request, res: Response, next: NextFunction) {
  res.send('Get a trip\'s picture given UUID if authorized');
});

/* POST (create) a new trip under authenticated user. */
router.post('/', function(req: Request, res: Response, next: NextFunction) {
  res.send('Create a new trip under the authenticated users ownership ');
});

/* PUT (update) a trip's information given uuid and if authorized. */
router.put('/', function(req: Request, res: Response, next: NextFunction) {
  res.send('Create a new trip under the authenticated users ownership ');
});

/* PUT (update) a trip's map information given uuid and if authorized. */
router.put('/:uuid/map', function(req: Request, res: Response, next: NextFunction) {
  res.send('Update a trip\'s map information');
});

/* PUT (update) a trip's timeline given uuid and if authorized. */
router.put('/:uuid/timeline', function(req: Request, res: Response, next: NextFunction) {
  res.send("Update a trip's timeline under the authenticated user's ownership");
});

/* DELETE a trip's information given uuid and if authorized. */
router.put('/:uuid/map', function(req: Request, res: Response, next: NextFunction) {
  res.send('Delete a trip\'s information');
});

export default router;
