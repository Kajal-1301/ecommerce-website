const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/userModel");


// Signup ---------------------------

const signupUser = async (req, res) => {
    const { userName, email, password } = req.body

    if (!userName || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required",
        })
    }

    try {
        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists with the same email! Please try again",
            })
        }

        const hashPassword = await bcrypt.hash(password, 12);
        const newUser = new User({
            userName,
            email: normalizedEmail,
            password: hashPassword,
        })

        await newUser.save();

        return res.status(201).json({
            success: true,
            message: "Registration successful",
        })

    } catch (e) {
        console.error(e);
        return res.status(500).json({
            success: false,
            message: "Some error occurred",
        })
    }
};


// login ---------------------

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required",
        });
    }

    try {
        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await User.findOne({ email: normalizedEmail });


        if (!existingUser) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const checkPasswordMatch = await bcrypt.compare(
            password,
            existingUser.password
        )

        if (!checkPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const token = jwt.sign(
            {
                id: existingUser._id,
                role: existingUser.role,
                email: existingUser.email,
                userName: existingUser.userName,
            },

            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        return res
            .cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
            })
            .status(200)
            .json({
                success: true,
                message: "Logged in successfully",
                user: {
                    email: existingUser.email,
                    role: existingUser.role,
                    id: existingUser._id,
                    userName: existingUser.userName,
                },
            });
    } catch (e) {
        console.error(e);
        return res.status(500).json({
            success: false,
            message: "Some error occurred",
        });
    }
};


// logout -----------------

const logoutUser = (req, res) => {
    res
        .clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
        })
        .status(200)
        .json({
            success: true,
            message: "Logged out successfully!",
        });
};


const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorised user!"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({
                success: false, message: "Unauthorised user!"
            });
        }
        req.user = {
            id: user._id,
            role: user.role,
            email: user.email,
            userName: user.userName,
        };
        next();

    } catch (error) {
        console.error(error);
        return res.status(401).json({
            success: false,
            message: "Unauthorised user!"
        });
    }
};


module.exports = { signupUser, loginUser, logoutUser, authMiddleware }