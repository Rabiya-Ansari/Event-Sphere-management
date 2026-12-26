import Expo from '../models/expo.js';
import AppError from '../utils/appError.js';

const expoFields = [
    'title',
    'startDate',
    'endDate',
    'location',
    'description',
    'theme',
    'status'
];

const getExpoData = (body = {}) => {

    return Object.fromEntries(
        expoFields
            .filter(field => Object.hasOwn(body, field))
            .map(field => [field, body[field]])
    );

};

const expoController = {

    createExpo: async (req, res) => {

        const expo = await Expo.create(getExpoData(req.body));

        return res.status(201).json({
            success: true,
            message: 'Expo created successfully.',
            data: expo
        });

    },

    getExpos: async (req, res) => {

        const expos = await Expo.find({
            deletedAt: null
        }).sort({ startDate: 1 });

        return res.status(200).json({
            success: true,
            data: expos
        });

    },

    getExpoById: async (req, res) => {

        const expo = await Expo.findOne({
            _id: req.params.id,
            deletedAt: null
        });

        if (!expo) {
            throw new AppError('Expo not found.', 404);
        }

        return res.status(200).json({
            success: true,
            data: expo
        });

    },

    updateExpo: async (req, res) => {

        const expo = await Expo.findOne({
            _id: req.params.id,
            deletedAt: null
        });

        if (!expo) {
            throw new AppError('Expo not found.', 404);
        }

        const data = getExpoData(req.body);

        if (!Object.keys(data).length) {
            throw new AppError('No valid fields provided.', 400);
        }

        expo.set(data);

        if (expo.endDate < expo.startDate) {
            throw new AppError('Invalid expo date range.', 400);
        }

        await expo.save();

        return res.status(200).json({
            success: true,
            message: 'Expo updated successfully.',
            data: expo
        });

    },

    deleteExpo: async (req, res) => {

        const expo = await Expo.findOneAndUpdate(
            {
                _id: req.params.id,
                deletedAt: null
            },
            {
                deletedAt: new Date()
            }
        );

        if (!expo) {
            throw new AppError('Expo not found.', 404);
        }

        return res.status(200).json({
            success: true,
            message: 'Expo deleted successfully.'
        });

    }

};

export default expoController;