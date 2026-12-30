import Session from "../models/session.js";

const sessionController = {
    allSessions: async (req, res, next) => {
        try {
            const sessions = await Session.find();
            res.send({ message: "Sessions fetched successfully", sessions });
        } catch (error) {
            console.error(error);
        }
    }
}

export default sessionController;