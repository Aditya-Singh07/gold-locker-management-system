const pool = require("../database/db");

// 🔹 GET ALL USERS
exports.getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, role, created_at FROM users ORDER BY id DESC"
    );

    res.status(200).json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

// 🔹 DELETE USER
exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM transactions WHERE user_id = $1", [id]);
    await pool.query("DELETE FROM lockers WHERE user_id = $1", [id]);
    await pool.query("DELETE FROM users WHERE id = $1", [id]);

    res.status(200).json({ message: "User deleted" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
};

// 🔹 SYSTEM STATS
exports.getSystemStats = async (req, res) => {
  try {
    const users = await pool.query("SELECT COUNT(*) FROM users");
    const lockers = await pool.query("SELECT COUNT(*) FROM lockers");
    const gold = await pool.query("SELECT SUM(balance) FROM lockers");

    res.status(200).json({
      totalUsers: parseInt(users.rows[0].count),
      totalLockers: parseInt(lockers.rows[0].count),
      totalGold: gold.rows[0].sum ? parseFloat(gold.rows[0].sum) : 0
    });

  } catch (err) {
    console.error("STATS ERROR:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// 🔥 GET ALL LOCKERS
exports.getAllLockers = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        lockers.id,
        users.name AS user_name,
        users.email,
        lockers.branch,
        lockers.balance,
        lockers.created_at
      FROM lockers
      JOIN users ON lockers.user_id = users.id
      ORDER BY lockers.id DESC
    `);

    res.status(200).json(result.rows);

  } catch (err) {
    console.error("LOCKER FETCH ERROR:", err.message);
    res.status(500).json({ message: "Failed to fetch lockers" });
  }
};

// 🔥 NEW: GET ALL BRANCHES
exports.getAllBranches = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM branches ORDER BY id DESC"
    );

    res.status(200).json(result.rows);

  } catch (err) {
    console.error("BRANCH FETCH ERROR:", err.message);
    res.status(500).json({ message: "Failed to fetch branches" });
  }
};