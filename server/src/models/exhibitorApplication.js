import mongoose from 'mongoose';

const exhibitorApplicationSchema = new mongoose.Schema({

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        required: true
    },

    exhibitor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    documents: [String],

    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },

    rejectionReason: {
        type: String,
        default: null
    }

}, { timestamps: true });

exhibitorApplicationSchema.index(
    { expo: 1, exhibitor: 1 },
    { unique: true }
);

const ExhibitorApplication = mongoose.model(
    'ExhibitorApplication',
    exhibitorApplicationSchema
);

export default ExhibitorApplication;