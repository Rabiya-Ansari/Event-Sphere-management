import mongoose from 'mongoose';

const boothSchema = new mongoose.Schema({

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        required: true
    },

    boothNumber: {
        type: String,
        required: true,
        trim: true
    },

    size: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ['available', 'reserved'],
        default: 'available'
    },

    assignedExhibitor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },

    products: [String],

    staff: [String],

    position: {
        x: Number,
        y: Number,
        width: Number,
        height: Number
    }

}, { timestamps: true });

boothSchema.index(
    { expo: 1, boothNumber: 1 },
    { unique: true }
);

const Booth = mongoose.model('Booth', boothSchema);

export default Booth;