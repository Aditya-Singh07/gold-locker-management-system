const db = require("../database/db");

exports.getDashboard = async (req, res) => {
  const userId = req.user.id;

  // 🔥 ALWAYS READ FROM LOCKER
  const locker = await db.query(
    "SELECT balance FROM lockers WHERE user_id = $1",
    [userId]
  );

  const balance = Number(locker.rows[0]?.balance || 0);

  const tx = await db.query(
    "SELECT COUNT(*) FROM transactions WHERE user_id = $1",
    [userId]
  );

  const recent = await db.query(
    "SELECT type, amount FROM transactions WHERE user_id = $1 ORDER BY id DESC LIMIT 5",
    [userId]
  );

  res.json({
    totalGold: balance,
    totalTransactions: parseInt(tx.rows[0].count),
    recentTransactions: recent.rows,
    chartData: []
  });
};