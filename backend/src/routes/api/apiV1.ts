import express from 'express';
import usersRouter from './v1/users';
import tripsRouter from './v1/trips';
import chatbotRouter from './v1/open-ai/openai';

var router = express.Router();

export default [
    router.use('/users', usersRouter),
    router.use('/trips', tripsRouter),
    router.use('/chatbot', chatbotRouter),
];
