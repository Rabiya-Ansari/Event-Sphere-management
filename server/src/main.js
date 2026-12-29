import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import session from 'express-session';
import authRoute from './routes/authRoutes.js';
import expoRoute from './routes/expoRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

const app = express();

dotenv.config();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.get('/', (req, res) => {
    res.send('EventSphere Backend is Running!');
});

app.use(authRoute);
app.use(expoRoute);

app.use(notFound);
app.use(errorHandler);

export default app;