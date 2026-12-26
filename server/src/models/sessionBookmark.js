import mongoose from 'mongoose';

const sessionBookmarkSchema = new mongoose.Schema({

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

    reminderEnabled: {
        type: Boolean,
        default: true
    }

}, { timestamps: true });

sessionBookmarkSchema.index(
    { session: 1, attendee: 1 },
    { unique: true }
);

const SessionBookmark = mongoose.model(
    'SessionBookmark',
    sessionBookmarkSchema
);

export default SessionBookmark;