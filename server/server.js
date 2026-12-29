import app from './src/main.js';
import connectDB from './src/config/db.js';

await connectDB();

app.listen(process.env.PORT || 5000, () => {
    console.log('Server running');
});