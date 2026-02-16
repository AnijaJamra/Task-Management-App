const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

//  REGISTER 
const register = async (req, res) => {
    try {
        let { name, email, password } = req.body;
        email = email.trim();
        password = password.toString().trim();
        const user = await User.create({
            name,
            email,
            password

        });
        res.json({
    status: true,
    message: "Register success",
    token: generateToken(user._id),
    user: {
        _id: user._id,
        name: user.name,
        email: user.email
    }
});
    }
    catch (err) {
        res.json({
            status: false,
            message: err.message
        });
   }
};


//  LOGIN
const login = async (req, res) => {
    try {
        let { email, password } = req.body;
        email = email.trim();
        password = password.toString().trim();
        const user = await User.findOne({ email });

        if (!user) {
            return res.json({
              status: false,
              message: "Invalid email or password"
            });

        }
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {

            return res.json({
                status: false,
                message: "Invalid email or password"
            });
        }
        res.json({
    status: true,
    message: "Login success",
    token: generateToken(user._id),
    user: {
        _id: user._id,
        name: user.name,
        email: user.email
    }
});

    }
    catch (err) {
        res.json({
            status: false,
            message: err.message
        });
    }

};

// TOKEN 
const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

module.exports = {register, login };
