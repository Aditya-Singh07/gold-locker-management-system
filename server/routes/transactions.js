const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/verifyToken");
const pool = require("../database/db");

// 📌 GET USER TRANSACTIONS
router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      "SELECT * FROM transactions WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error" });
  }
});

module.exports = router;