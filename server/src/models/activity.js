import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        required: true
    },

    booth: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booth',
        default: null
    },

    session: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Session',
        default: null
    },

    type: {
        type: String,
        enum: [
            'expo_view',
            'booth_view',
            'booth_visit',
            'session_view'
        ],
        required: true
    }

}, { timestamps: true });

activitySchema.index({ expo: 1, type: 1, createdAt: -1 });

const Activity = mongoose.model('Activity', activitySchema);

export default Activity;