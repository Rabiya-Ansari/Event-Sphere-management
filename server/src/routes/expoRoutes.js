import express from 'express';
import expoController from '../controllers/expoController.js';

const expoRoute = express.Router();

expoRoute.get('/', expoController.getExpos);

expoRoute.get('/:id', expoController.getExpoById);

export default expoRoute;