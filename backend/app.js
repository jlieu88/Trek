var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var usersRouter = require('./routes/api/v1/users');
var tripsRouter = require('./routes/api/v1/trips');
var destinationsRouter = require('./routes/api/v1/destination');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/users', usersRouter);
app.use('/trips', tripsRouter);
app.use('/destination', destinationsRouter);

module.exports = app;
