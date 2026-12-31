import express from 'express';
import authController from '../controllers/authController.js';
import upload from '../middleware/uploadMiddleware.js';

const authRoute = express.Router();

authRoute.get('/exhibitors', authController.getExhibitors);
authRoute.get('/attendees', authController.getAttendees);
authRoute.post('/register', upload.single("image"), authController.registerUser);
authRoute.post('/login', authController.loginUser);

export default authRoute;