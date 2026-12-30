import mongoose from 'mongoose';

mongoose.connection.on('error', (err) => {
    console.error('MongoDB Error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('MongoDB Disconnected');
});

const connectDB = async () => {

    try {

        await mongoose.connect(process.env.DB_URL);
        console.log('Connected DB Name:', mongoose.connection.name);

    } catch (err) {

        console.error('MongoDB Connection Failed:', err);
        process.exit(1);

    }

};

export default connectDB;