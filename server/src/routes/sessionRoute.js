import express from 'express';
import sessionController from '../controllers/sessionController.js';

const sessionRoute = express.Router();
sessionRoute.get('/sessions', sessionController.allSessions);

export default sessionRoute;
