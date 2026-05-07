const express = require("express");
const router = express.Router();
const db = require("../database/db");
const verifyToken = require("../middleware/verifyToken");

// GET NOTIFICATIONS
router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await db.query(
      "SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error" });
  }
});

// MARK AS READ
router.put("/:id", verifyToken, async (req, res) => {
  try {
    await db.query(
      "UPDATE notifications SET is_read = true WHERE id = $1",
      [req.params.id]
    );

    res.json({ msg: "Marked as read" });
  } catch (err) {
    res.status(500).json({ msg: "Error" });
  }
});

module.exports = router;