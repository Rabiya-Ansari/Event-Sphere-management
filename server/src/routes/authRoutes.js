import express from 'express';
import { body } from 'express-validator';
import authController from '../controllers/authController.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const authRoute = express.Router();

authRoute.post(
    '/register',

    [
        body('name')
            .isString().bail()
            .trim()
            .notEmpty()
            .withMessage('Name is required.'),

        body('email')
            .isString().bail()
            .trim()
            .isEmail()
            .withMessage('Invalid email address.')
            .bail()
            .customSanitizer(value => value.toLowerCase()),

        body('password')
            .isString().bail()
            .isLength({ min: 8 })
            .withMessage('Password must contain at least 8 characters.')
            .bail()
            .custom(value => Buffer.byteLength(value, 'utf8') <= 72)
            .withMessage('Password is too long.'),

        body('role')
            .optional()
            .isIn(['attendee', 'exhibitor'])
            .withMessage('Invalid user role.')
    ],

    validateRequest,
    authController.registerUser
);

export default authRoute;