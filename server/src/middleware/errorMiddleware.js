import AppError from '../utils/appError.js';

export const notFound = (req, res, next) => {
    next(new AppError('Route not found.', 404));
};

export const errorHandler = (error, req, res, next) => {

    if (res.headersSent) {
        return next(error);
    }

    let statusCode = 500;
    let message = 'Internal server error.';

    if (error instanceof AppError) {
        statusCode = error.statusCode;
        message = error.message;
    }

    else if (error.name === 'ValidationError') {
        statusCode = 400;
        message = 'Invalid request data.';
    }

    else if (error.name === 'CastError') {
        statusCode = 400;
        message = 'Invalid resource ID or field value.';
    }

    else if (error.code === 11000) {
        statusCode = 409;
        message = 'Record already exists.';
    }

    else if (error.type === 'entity.parse.failed') {
        statusCode = 400;
        message = 'Invalid JSON format.';
    }

    else if (error.type === 'entity.too.large') {
        statusCode = 413;
        message = 'Request body is too large.';
    }

    if (statusCode === 500) {
        console.error(error);
    }

    return res.status(statusCode).json({
        success: false,
        message 
    });

};