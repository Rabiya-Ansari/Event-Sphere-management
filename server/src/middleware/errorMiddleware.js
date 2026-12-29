export const notFound = (req, res) => {

    res.status(404).json({
        message: 'Route not found.'
    });

};

export const errorHandler = (error, req, res, next) => {

    if (res.headersSent) {
        return next(error);
    }

    if (error.name === 'ValidationError' || error.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid request data.'
        });
    }

    if (error.code === 11000) {
        return res.status(409).json({
            message: 'Record already exists.'
        });
    }

    const status = error.statusCode || 500;

    if (status === 500) {
        console.error(error);
    }

    return res.status(status).json({
        message: status === 500 ? 'Internal server error.' : error.message
    });

};