const db = require("../database/db");

// 🔐 CREATE LOCKER
exports.createLocker = async (req, res) => {
  try {
    const { name, branch, gold } = req.body;

    if (!name || !branch || !gold) {
      return res.status(400).json({ msg: "All fields required" });
    }

    // 🔥 CHECK: locker already exists
    const existing = await db.query(
      "SELECT * FROM lockers WHERE user_id = $1",
      [req.user.id]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({
        msg: "You already have a locker ❌"
      });
    }

    // 🔥 NEW: GENERATE LOCKER NUMBER
    const lockerNumber = `GL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // 🔥 INSERT (UPDATED)
    await db.query(
      "INSERT INTO lockers (user_id, user_name, branch, balance, locker_number) VALUES ($1, $2, $3, $4, $5)",
      [req.user.id, name, branch, gold, lockerNumber]
    );

    res.json({ msg: "Locker created successfully ✅" });

  } catch (err) {
    console.error("LOCKER ERROR:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
};


// 🔍 GET MY LOCKER
exports.getMyLocker = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await db.query(
      "SELECT * FROM lockers WHERE user_id = $1 ORDER BY id DESC LIMIT 1",
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ msg: "No locker found" });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error("GET LOCKER ERROR:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
};