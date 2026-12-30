import express from 'express';
import exibitorAppController from '../controllers/exibitorAppController.js';

const appRoute = express.Router();

appRoute.get("/applications", exibitorAppController.getApplications);
export default appRoute;