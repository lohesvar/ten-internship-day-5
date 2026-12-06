const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");

const getCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
});

const createToken = (userId) => {
    if (!process.env.JWT_SECRET) throw new AppError("JWT_SECRET is not configured", 500);
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

const sendAuthResponse = (res, user, statusCode = 200) => {
    const token = createToken(user._id);
    res.cookie("token", token, getCookieOptions());
    res.status(statusCode).json({ status: "success", data: { user } });
};

const register = async (req, res, next) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        if (!firstName || !lastName || !email || !password) {
            throw new AppError("First name, last name, email, and password are required", 400);
        }

        const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
        if (existingUser) throw new AppError("An account with this email already exists", 409);

        const user = await User.create({ firstName, lastName, email, password });
        sendAuthResponse(res, user, 201);
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) throw new AppError("Email and password are required", 400);

        const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
        if (!user || !(await user.comparePassword(password))) {
            throw new AppError("Invalid email or password", 401);
        }

        sendAuthResponse(res, user);
    } catch (error) {
        next(error);
    }
};

const logout = (_req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
    });
    res.status(200).json({ status: "success", message: "Logged out successfully" });
};

const getMe = (req, res) => {
    res.status(200).json({ status: "success", data: { user: req.user } });
};

module.exports = { register, login, logout, getMe };
