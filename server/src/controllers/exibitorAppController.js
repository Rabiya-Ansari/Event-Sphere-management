import bcrypt from 'bcrypt';
import ExhibitorApplication from "../models/exhibitorApplication.js";

const exibitorAppController = {
    getApplications: async (req, res, next) => {
        try {
            const applications = await ExhibitorApplication.find()
               res.send({message:"Applications fetched successfully", applications});
            
        } catch (error) {
            next(error);
        }
    }
}

export default exibitorAppController;