const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/verifyToken");
const adminMiddleware = require("../middleware/authMiddleware");

const { 
  getSystemStats, 
  getAllLockers, 
  getAllBranches 
} = require("../controllers/adminController");

// 🔥 TEST ADMIN ROUTE
router.get("/", verifyToken, adminMiddleware, (req, res) => {
  res.json({ msg: "Welcome Admin" });
});

// ✅ SYSTEM STATS
router.get("/stats", verifyToken, adminMiddleware, getSystemStats);

// 🔥 ALL LOCKERS
router.get("/lockers", verifyToken, adminMiddleware, getAllLockers);

// 🔥 NEW: ALL BRANCHES
router.get("/branches", verifyToken, adminMiddleware, getAllBranches);

module.exports = router;