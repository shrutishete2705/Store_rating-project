const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth");
const authorizeRole = require("../middleware/role");

const { addStore } = require("../controllers/storeController");

const {
    addUser,
    dashboard,
    getUsers,
    getStores,
    searchUsers
} = require("../controllers/adminController");

// Dashboard
router.get("/dashboard", verifyToken, authorizeRole("ADMIN"), dashboard);

// Add User
router.post("/add-user", verifyToken, authorizeRole("ADMIN"), addUser);

// Add Store
router.post("/add-store", verifyToken, authorizeRole("ADMIN"), addStore);

// Get Users
router.get("/users", verifyToken, authorizeRole("ADMIN"), getUsers);

// Search Users
router.get("/search-users", verifyToken, authorizeRole("ADMIN"), searchUsers);

// Get Stores
router.get("/stores", verifyToken, authorizeRole("ADMIN"), getStores);

module.exports = router;