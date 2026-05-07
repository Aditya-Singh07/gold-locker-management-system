const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/verifyToken");
const dashboardController = require("../controllers/dashboardController");

// ✅ GET DASHBOARD DATA
router.get("/", verifyToken, dashboardController.getDashboard);

module.exports = router;