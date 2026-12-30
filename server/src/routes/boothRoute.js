import express from 'express';
import boothControllr from '../controllers/boothController.js';

const boothRoute=express.Router();

boothRoute.get("/booths",boothControllr.getAllBooths);
export default boothRoute;