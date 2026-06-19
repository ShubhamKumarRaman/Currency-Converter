const User = require('../../models/User')

const { generateAccessToken, generateRefreshToken } = require('../../utils/generateToken');

exports.registerUser = async (data) => {

    const existingUser = await User.findOne({ email: data.email })

    if (existingUser) {
        throw new Error("User already exists");
    }

    const user = await User.create(data);

    return user;
};

exports.loginUser = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Invalid credentials");
    }

    const match = await user.comparePassword(password);

    if (!match) {
        throw new Error("Invalid credentials");
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    return { user, accessToken, refreshToken };
};