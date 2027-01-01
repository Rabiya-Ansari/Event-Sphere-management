import express from 'express';
import expoController from '../controllers/expoController.js';
// import { authenticate, authorizeAdmin } from '../middleware/authMiddleware.js';

const expoRoute = express.Router();

expoRoute.get('/expos', expoController.allExpos);
expoRoute.get('/expos/:id', expoController.getExpoById);

// expoRoute.use('/expos', authenticate, authorizeAdmin);

expoRoute.post('/expos', expoController.createExpo);
expoRoute.patch('/expos/:id', expoController.updateExpo);
expoRoute.delete('/expos/:id', expoController.deleteExpo);

export default expoRoute;