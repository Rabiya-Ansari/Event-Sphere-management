import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    type: {
        type: String,
        enum: [
            'session_reminder',
            'schedule_update',
            'expo_update',
            'booth_update',
            'application_update',
            'message'
        ],
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    message: {
        type: String,
        required: true,
        trim: true
    },

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        default: null
    },

    session: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Session',
        default: null
    },

    readAt: {
        type: Date,
        default: null
    }

}, { timestamps: true });

notificationSchema.index({ user: 1, createdAt: -1 });

const Notification = mongoose.model(
    'Notification',
    notificationSchema
);

export default Notification;