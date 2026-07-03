const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth");

const {
    getStores,
    searchStores
} = require("../controllers/storeController");

router.get("/", verifyToken, getStores);

router.get("/search", verifyToken, searchStores);

module.exports = router;