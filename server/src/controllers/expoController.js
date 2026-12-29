import Expo from '../models/expo.js';

const expoFields = [
    'title',
    'startDate',
    'endDate',
    'location',
    'description',
    'theme',
    'floorPlan',
    'status'
];

const getExpoData = (body = {}) => {

    const data = {};

    for (const field of expoFields) {
        if (body[field] !== undefined) {
            data[field] = body[field];
        }
    }

    return data;
};

const expoController = {

    createExpo: async (req, res, next) => {

        try {

            const expo = await Expo.create(getExpoData(req.body));

            return res.status(201).json({
                message: 'Expo created successfully.',
                data: expo
            });

        } catch (error) {
            next(error);
        }

    },

    getExpos: async (req, res, next) => {

        try {

            const expos = await Expo.find({
                deletedAt: null
            }).sort({ startDate: 1 });

            return res.status(200).json({
                data: expos
            });

        } catch (error) {
            next(error);
        }

    },

    getExpoById: async (req, res, next) => {

        try {

            const expo = await Expo.findOne({
                _id: req.params.id,
                deletedAt: null
            });

            if (!expo) {
                return res.status(404).json({
                    message: 'Expo not found.'
                });
            }

            return res.status(200).json({
                data: expo
            });

        } catch (error) {
            next(error);
        }

    },

    updateExpo: async (req, res, next) => {

        try {

            const expo = await Expo.findOne({
                _id: req.params.id,
                deletedAt: null
            });

            if (!expo) {
                return res.status(404).json({
                    message: 'Expo not found.'
                });
            }

            const data = getExpoData(req.body);

            if (!Object.keys(data).length) {
                return res.status(400).json({
                    message: 'No valid fields provided.'
                });
            }

            expo.set(data);
            await expo.save();

            return res.status(200).json({
                message: 'Expo updated successfully.',
                data: expo
            });

        } catch (error) {
            next(error);
        }

    },

    deleteExpo: async (req, res, next) => {

        try {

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
                return res.status(404).json({
                    message: 'Expo not found.'
                });
            }

            return res.status(200).json({
                message: 'Expo deleted successfully.'
            });

        } catch (error) {
            next(error);
        }

    }

};

export default expoController;