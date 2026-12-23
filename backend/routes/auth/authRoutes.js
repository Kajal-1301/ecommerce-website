const express = require("express");
const userRouter = express.Router();

const { signupUser, loginUser, logoutUser, authMiddleware } = require("../../controllers/auth/authController")


userRouter.post("/signup", signupUser);
userRouter.post("/login", loginUser);
userRouter.post("/logout", logoutUser);
userRouter.get("/check-auth", authMiddleware, (req, res) => {
    const user = req.user;
    res.status(200).json({
        success: true,
        message: "Authenticated user!",
        user,
    });
});

module.exports = userRouter;