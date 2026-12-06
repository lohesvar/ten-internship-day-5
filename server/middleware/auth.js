const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");

const protect = async (req, _res, next) => {
    try {
        const token = req.cookies && req.cookies.token;
        if (!token) return next(new AppError("Authentication required", 401));

        const secret = process.env.JWT_SECRET;
        if (!secret) return next(new AppError("Server authentication is not configured", 500));

        const decoded = jwt.verify(token, secret);
        const user = await User.findById(decoded.id);
        if (!user) return next(new AppError("User no longer exists", 401));

        req.user = user;
        next();
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return next(new AppError("Authentication session is invalid", 401));
        }
        next(error);
    }
};

const authorize = (...roles) => (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        return next(new AppError("You do not have permission to perform this action", 403));
    }
    next();
};

module.exports = { protect, authorize };
