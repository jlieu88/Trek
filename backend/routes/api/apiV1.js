var express = require('express');
var usersRouter = require('./v1/users');
var tripsRouter = require('./v1/trips');
var destinationsRouter = require('./v1/destination');

var router = express.Router();

module.exports = [
    router.use('/users', usersRouter),
    router.use('/trips', tripsRouter),
    router.use('/destination', destinationsRouter)
];

