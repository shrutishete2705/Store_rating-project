const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth");

const {
    addRating
} = require("../controllers/ratingController");

router.post("/", verifyToken, addRating);

module.exports = router;