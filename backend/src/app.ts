import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import mongoose from 'mongoose';

import apiV1 from './routes/api/apiV1';

const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/v1', apiV1);

// Connecting to the MongoDB cluster
const atlasUri = "mongodb+srv://m001-student:m001-mongodb-basics@sandbox.epbfbyc.mongodb.net/?retryWrites=true&w=majority&appName=Sandbox"; // TODO: change this to a production database?
mongoose.connect(atlasUri).then(
    () => console.log("Successfully connected to Atlas MongoDB server!")
).catch(
    error => console.log("Error connecting to MongoDB Atlas server: " + error)
);

export default app;
