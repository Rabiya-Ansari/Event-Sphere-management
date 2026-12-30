import bcrypt from 'bcrypt';
import Booth from '../models/booth.js';

const boothControllr = {
    getAllBooths: async (req, res, next) => {
        try {
            const booths = await Booth.find();
            res.send({ message: "Booths fetched successfully", booths });
        } catch (err) {
            console.error(err);
        }
    }
}
export default boothControllr;