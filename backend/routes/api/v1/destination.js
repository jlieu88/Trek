var express = require('express');
var router = express.Router();

/* GET some destination stuff. */

router.get('/', function(req, res, next) {
  res.send('Get information about destination');
});

module.exports = router;
