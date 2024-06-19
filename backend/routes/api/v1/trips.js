var express = require('express');
var router = express.Router();

/* NOTE: these endpoints are all /api/v1/

/* GET list of trips. */
router.get('/', function(req, res, next) {
  res.send('Get all the trips associated with the authenticated user');
});

/* GET list of trips associated with a particular user. */
router.get('/:username', function(req, res, next) {
  res.send('Get all the trips associated with a particular username. If auth token provided, more trips will be displayed (depending on privacy).');
});

/* GET a particular trip given UUID if authorized. */
router.get('/:uuid', function(req, res, next) {
  res.send('Get detailed trip information for the trip given UUID if user is authorized');
});

/* GET a particular trip's map information given UUID if authorized. */
router.get('/:uuid/map', function(req, res, next) {
  res.send('Get a trip\'s map information given UUID if authorized');
});

/* GET a particular trip's map information given UUID if authorized. */
router.get('/:uuid/map', function(req, res, next) {
  res.send('Get a trip\'s map information given UUID if authorized');
});

/* GET a particular trip's picture given UUID if authorized. */
router.get('/:uuid/picture', function(req, res, next) {
  res.send('Get a trip\'s picture given UUID if authorized');
});

/* POST (create) a new trip under authenticated user. */
router.post('/', function(req, res, next) {
  res.send('Create a new trip under the authenticated users ownership ');
});

/* PUT (update) a trip's information given uuid and if authorized. */
router.put('/', function(req, res, next) {
  res.send('Create a new trip under the authenticated users ownership ');
});

/* PUT (update) a trip's map information given uuid and if authorized. */
router.put('/:uuid/map', function(req, res, next) {
  res.send('Update a trip\'s map information');
});

/* DELETE a trip's information given uuid and if authorized. */
router.put('/:uuid/map', function(req, res, next) {
  res.send('Delete a trip\'s information');
});

module.exports = router;
