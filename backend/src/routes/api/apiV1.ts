import express from 'express';
const { auth } = require('express-oauth2-jwt-bearer');
import usersRouter from './v1/users';
import tripsRouter from './v1/trips';
import chatbotRouter from './v1/openai';
import ablyRouter from "./v1/ably";

var router = express.Router();

export default [
    router.use('/users', usersRouter),
    router.use('/trips', tripsRouter),
    router.use('/chatbot', chatbotRouter),
    router.use('/ably', ablyRouter)
];
