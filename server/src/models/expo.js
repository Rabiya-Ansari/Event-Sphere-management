import mongoose from 'mongoose';

const expoSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    startDate: {
        type: Date,
        required: true
    },

    endDate: {
        type: Date,
        required: true,
        validate: {
            validator: function (value) {
                return value >= this.startDate;
            },
            message: 'End date cannot be before start date.'
        }
    },

    location: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    theme: {
        type: String,
        required: true
    },

    floorPlan: {
        type: String,
        default: null
    },

    status: {
        type: String,
        enum: ['upcoming', 'ongoing', 'completed'],
        default: 'upcoming'
    },
    deletedAt: {
        type: Date,
        default: null
    }

}, { timestamps: true });

const Expo = mongoose.model('Expo', expoSchema);

export default Expo;