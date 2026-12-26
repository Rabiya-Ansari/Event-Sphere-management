import mongoose from 'mongoose';

const expoRegistrationSchema = new mongoose.Schema({

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        required: true
    },

    attendee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    status: {
        type: String,
        enum: ['registered', 'cancelled'],
        default: 'registered'
    }

}, { timestamps: true });

expoRegistrationSchema.index(
    { expo: 1, attendee: 1 },
    { unique: true }
);

const ExpoRegistration = mongoose.model(
    'ExpoRegistration',
    expoRegistrationSchema
);

export default ExpoRegistration;