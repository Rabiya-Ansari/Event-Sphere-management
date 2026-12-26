import bcrypt from 'bcrypt';
import User from '../models/user.js';
import AppError from '../utils/appError.js';

const authController = {

    registerUser: async (req, res) => {

        const {
            name,
            email,
            password,
            role = 'attendee'
        } = req.validated.body;

        const existingUser = await User.exists({ email });

        if (existingUser) {
            throw new AppError('Email already registered.', 409);
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        return res.status(201).json({
            success: true,
            message: 'User registered successfully.',
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    }

};

export default authController;