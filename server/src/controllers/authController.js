import bcrypt from 'bcrypt';
import User from '../models/user.js';

const authController = {

    registerUser: async (req, res) => {
        try {

            const {
                name,
                email,
                password,
                role,
                companyName,
                expoTitle,
                category,
                description,
                contactEmail,
                companyLogo
            } = req.body;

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
                role: role === 'exhibitor' ? 'exhibitor' : 'attendee',
                companyName: companyName || null,
                expoTitle: expoTitle || null,
                category: category || null,
                description: description || null,
                contactEmail: contactEmail || email,
                logo: companyLogo || null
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

    loginUser: async (req, res) => {

        try {

            console.log("Logging")

            const { email, password } = req.body;

            const isRegistered = await User.findOne({ email : email }).select('+password');

            if(isRegistered){
                const isMatch = await bcrypt.compare(password, isRegistered.password);
                if(isMatch){
                     res.send({message : "Login Successfull", isRegistered});
                }
                else {
                    res.send({message : "Password is incorrect"});
                }
            }
            else {
                 res.send({message : "User not exist"});
            }
            }

        catch (error) {
            console.error(error);
        }

    },

    getExhibitors: async (req, res, next) => {

        try {

            const exhibitors = await User.find({ role: 'exhibitor' });
            res.send({ message: 'Exhibitors fetched successfully', exhibitors });

        } catch (error) {
            next(error);
        }

    },
    getAttendees: async (req, res, next) => {
    try {
        const attendees = await User.find({ role: 'attendee' });
        res.send({ message: 'Attendees fetched successfully', attendees });
    } catch (err) {
       console.log(err)
    }
}

};

export default authController;
