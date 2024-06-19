var express = require('express');
var usersRouter = require('./v1/users');
var tripsRouter = require('./v1/trips');
var destinationsRouter = require('./v1/destination');

var router = express.Router();

module.exports = [
    router.get('/users', usersRouter),
    router.get('/trips', tripsRouter),
    router.get('/destination', destinationsRouter)
];

