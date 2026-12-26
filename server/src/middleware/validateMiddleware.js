import { validationResult, matchedData, param } from 'express-validator';
import AppError from '../utils/appError.js';

export const validateRequest = (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const message = errors.array({ onlyFirstError: true })
            .map(error => error.msg)
            .join(', ');

        return next(new AppError(message, 400));
    }

    req.validated = {
        body: matchedData(req, { locations: ['body'] }),
        params: matchedData(req, { locations: ['params'] }),
        query: matchedData(req, { locations: ['query'] })
    };

    next();

};

export const validateId = [
    param('id').isMongoId().withMessage('Invalid resource ID.'),
    validateRequest
];