const db = require("../database/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    await db.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)",
      [name, email, hashed, "user"]
    );

    res.json({ msg: "User registered successfully ✅" });

  } catch (err) {
    console.error("REGISTER ERROR:", err.message);
    res.status(500).json({ msg: "Error" });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await db.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(400).json({ msg: "User not found" });
    }

    const valid = await bcrypt.compare(
      password,
      user.rows[0].password
    );

    if (!valid) {
      return res.status(400).json({ msg: "Wrong password" });
    }

    const token = jwt.sign(
      {
        id: user.rows[0].id,
        role: user.rows[0].role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: user.rows[0],
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err.message);
    res.status(500).json({ msg: "Error" });
  }
};

// 🔥 UPDATED FORGOT PASSWORD (FINAL FIX)
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(400).json({ msg: "Email not found" });
    }

    // 🔥 SHORT TOKEN (clean demo)
    const resetToken = Math.random().toString(36).substring(2, 10);

    // 🔥 WILL PRINT IN TERMINAL (NOT BROWSER)
    console.log("🔥 RESET TOKEN:", resetToken);

    return res.json({
      msg: "Reset link generated (check server console)",
      token: resetToken
    });

  } catch (err) {
    console.error("FORGOT PASSWORD ERROR:", err.message);
    return res.status(500).json({ msg: "Server error" });
  }
};

// RESET PASSWORD
exports.resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({ msg: "Token and new password required" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    // ⚠️ DEMO: update first user
    await db.query(
      "UPDATE users SET password = $1 WHERE id = $2",
      [hashed, 1]
    );

    return res.json({ msg: "Password reset successful ✅" });

  } catch (err) {
    console.error("RESET PASSWORD ERROR:", err.message);
    return res.status(500).json({ msg: "Server error" });
  }
};