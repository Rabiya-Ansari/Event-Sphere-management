import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        select: false
    },

    role: {
        type: String,
        default: 'attendee'
    },
    companyName: {
        type: String,
        default: null,
        trim: true
    },
    expoTitle: {
        type: String,
        default: null
    },
    category: {
        type: String,
        default: null,
        trim: true
    },

    description: {
        type: String,
        default: null,
    },

    logo: {
        type: String,
        default: null,
    },

    contactEmail: {
        type: String,
        lowercase: true,
        default: null,
        trim: true
    }

}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;