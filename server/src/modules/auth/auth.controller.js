const { token } = require('morgan');
const User = require('../../models/User')

const authService = require('./auth.service')
const jwt = require('jsonwebtoken')

exports.register = async (req, res, next) => {
    try {
        const user = await authService.registerUser(req.body);

        res.status(201).json({
            success: true,
            user
        })
    } catch (error) {
        next(error);
    }
}

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const result = await authService.loginUser(email, password);

        res.cookie(
            "refreshToken",
            result.refreshToken,
            {
                httpOnly: true,
                secure: false,
            }
        )

        res.json({
            success: true,
            accessToken: result.accessToken,
            user: result.user
        })
    } catch (error) {
        next(error);
    }
};

exports.logout = (req, res) => {
    res.clearCookie("refreshToken");

    res.json({
        success: true,
        message: "Logged out successfully"
    })
};

exports.getCurrentUser = async (req, res) => {
    const user = await User.findById(
        req.user.id
    ).select("-password");

    res.json(user);
};

exports.refreshToken = async (req, res) => {
    const token = req.cookie.refreshToken;

    if (!token) {
        return res.status(401).json({
            message: "No refresh token"
        })
    }

    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

    const accessToken = jwt.sign(
        {
            id: decoded.id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "15m"
        }
    )

    res.json({
        accessToken
    })

};