import mongoose from 'mongoose';

const sessionRegistrationSchema = new mongoose.Schema({

    session: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Session',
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

sessionRegistrationSchema.index(
    { session: 1, attendee: 1 },
    { unique: true }
);

const SessionRegistration = mongoose.model(
    'SessionRegistration',
    sessionRegistrationSchema
);

export default SessionRegistration;