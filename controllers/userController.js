const User = require("../models/user");

// Create User
const createUser = async (req, res) => {

    try {

        const user = new User({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            mobile: req.body.mobile,
            email: req.body.email,
            address: {
                street: req.body.street,
                city: req.body.city,
                state: req.body.state,
                country: req.body.country
            },
            loginId: req.body.loginId,
            password: req.body.password
        });

        const savedUser = await user.save();

        res.status(201).json({
            success: true,
            message: "User Created Successfully",
            data: savedUser
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get All Users
const getUsers = async (req, res) => {

    try {

        const users = await User.find();

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createUser,
    getUsers
};