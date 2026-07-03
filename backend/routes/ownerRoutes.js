const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth");
const authorizeRole = require("../middleware/role");

const {
    ownerDashboard
} = require("../controllers/ownerController");

router.get(
    "/dashboard",
    verifyToken,
    authorizeRole("OWNER"),
    ownerDashboard
);

module.exports = router;