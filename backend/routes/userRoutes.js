const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth");

const {
    getProfile,
    changePassword
} = require("../controllers/userController");

// Logged-in User Profile
router.get("/profile", verifyToken, getProfile);

// Change Password
router.put("/change-password", verifyToken, changePassword);

module.exports = router;