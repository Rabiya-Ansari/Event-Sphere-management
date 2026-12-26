import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema({

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    speaker: {
        type: String,
        required: true
    },

    topic: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: ['session', 'workshop'],
        default: 'session'
    },

    startTime: {
        type: Date,
        required: true
    },

    endTime: {
        type: Date,
        required: true,
        validate: {
            validator: function (value) {
                return value > this.startTime;
            },
            message: 'End time must be after start time.'
        }
    },

    location: {
        type: String,
        required: true
    }

}, { timestamps: true });
sessionSchema.index({ expo: 1, startTime: 1 });

const Session = mongoose.model('Session', sessionSchema);

export default Session;