const router = require("express").Router();

// ✅ UPDATED destructuring import
const { register, login, forgotPassword, resetPassword } = require("../controllers/authController");

// EXISTING ROUTES
router.post("/register", register);
router.post("/login", login);

// 🔥 FORGOT PASSWORD
router.post("/forgot-password", forgotPassword);

// 🔥 RESET PASSWORD
router.post("/reset-password", resetPassword);

module.exports = router;