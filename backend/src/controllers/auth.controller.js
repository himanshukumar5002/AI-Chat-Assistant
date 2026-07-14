const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function getRegisterController(req, res) {
    return res.redirect("/");
}

async function postRegisterController(req, res) {
    const { username, email, password } = req.body;

    const isUserExists = await userModel.findOne({
        $or: [
            { username: username },
            { email: email }
        ]
    });

    if (isUserExists) {
        return res.status(400).json({
            message: "User already exists with this username or email"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username: username,
        email: email,
        password: hashedPassword
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie('token', token);

    return res.status(201).json({
        success: true,
        message: "Registered successfully",
        user: { username: user.username, email: user.email }
    });
}

async function getLoginController(req, res) {
    return res.redirect("/");
}

async function postLoginController(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({
        email: email
    });

    if (!user) {
        return res.status(400).json({ message: 'User not found' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie('token', token);

    return res.status(200).json({
        success: true,
        message: 'Logged in successfully',
        user: { username: user.username, email: user.email }
    });
}

async function getMeController(req, res) {
    if (!req.user) {
        return res.status(401).json({ message: "Not authenticated" });
    }
    return res.status(200).json({
        user: { username: req.user.username, email: req.user.email }
    });
}

async function userLogout(req, res) {
    res.clearCookie('token');
    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
}

module.exports = {
    getRegisterController,
    postRegisterController,
    getLoginController,
    postLoginController,
    getMeController,
    userLogout
};