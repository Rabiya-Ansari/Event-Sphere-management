import mongoose from 'mongoose';

const exhibitorProfileSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },

    companyName: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    logo: {
        type: String,
        default: null
    },

    products: [String],

    contactEmail: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    contactPhone: {
        type: String,
        required: true
    }

}, { timestamps: true });

const ExhibitorProfile = mongoose.model(
    'ExhibitorProfile',
    exhibitorProfileSchema
);

export default ExhibitorProfile;