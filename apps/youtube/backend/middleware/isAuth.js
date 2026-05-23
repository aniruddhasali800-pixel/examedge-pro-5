import jwt from "jsonwebtoken"

const isAuth = async (req, res, next) => {
    try {
        let { token } = req.cookies;
        if (!token) {
            // Bypassed: Set a default userId if no token is present
            // We'll try to find the first user in the DB to use as a fallback
            const User = (await import("../model/userModel.js")).default;
            const fallbackUser = await User.findOne();
            req.userId = fallbackUser ? fallbackUser._id : "65e7d5f5e5f5e5f5e5f5e5f5"; // Dummy ID if no users exist
            return next();
        }
        let verifyToken = await jwt.verify(token, process.env.JWT_SECRET);
        if (!verifyToken) {
            const User = (await import("../model/userModel.js")).default;
            const fallbackUser = await User.findOne();
            req.userId = fallbackUser ? fallbackUser._id : "65e7d5f5e5f5e5f5e5f5e5f5";
            return next();
        }
        req.userId = verifyToken.userId;
        next();
    } catch (error) {
        // Fallback on error as well
        req.userId = "65e7d5f5e5f5e5f5e5f5e5f5";
        next();
    }
}

export default isAuth