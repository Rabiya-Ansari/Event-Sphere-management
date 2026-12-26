import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoute from './routes/authRoutes.js';
import expoRoute from './routes/expoRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';


const app = express();

dotenv.config();

connectDB();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoute);
app.use('/api/expos', expoRoute);
app.use(notFound);
app.use(errorHandler);

app.get('/', (req, res) => {
    res.send('EventSphere Backend is Running!');
});

app.listen(process.env.PORT, () => {
    console.log(`Server Running on PORT : http://localhost:${process.env.PORT}/`);
});