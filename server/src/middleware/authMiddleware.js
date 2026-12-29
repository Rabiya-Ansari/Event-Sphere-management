export const authenticate = (req, res, next) => {

    if (!req.session?.user) {
        return res.status(401).json({
            message: 'Login required.'
        });
    }

    next();
};

export const authorizeAdmin = (req, res, next) => {

    if (req.session?.user?.role !== 'admin') {
        return res.status(403).json({
            message: 'Access denied.'
        });
    }

    next();
};