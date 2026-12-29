import bcrypt from 'bcrypt';
import User from '../models/user.js';

const authController = {

    registerUser: async (req, res, next) => {

        try {

            const { name, email, password, role ,companyDocument,companyLogo} = req.body;

            const existingUser = await User.findOne({ email });

            if (existingUser) {
                return res.status(409).json({
                    message: 'Email already registered.'
                });
            }

            const hashedPassword = await bcrypt.hash(password, 12);

            const user = await User.create({
                name,
                email,
                password: hashedPassword,
                role: role === 'exhibitor' ? 'exhibitor' : 'attendee'
            });

            return res.status(201).json({
                message: 'Registration successful.',
                data: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            next(error);
        }

    },

    loginUser: async (req, res, next) => {

        try {

            const { email, password } = req.body;

            const user = await User.findOne({ email }).select('+password');

            if (!user || !(await bcrypt.compare(password, user.password))) {
                return res.status(401).json({
                    message: 'Invalid email or password.'
                });
            }

            req.session.regenerate((error) => {

                if (error) return next(error);

                req.session.user = {
                    id: user._id,
                    role: user.role
                };

                return res.status(200).json({
                    message: 'Login successful.',
                    role: user.role
                });

            });

        } catch (error) {
            next(error);
        }

    }

};

export default authController;