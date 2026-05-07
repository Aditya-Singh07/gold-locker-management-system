const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ msg: "No token" });
  }

  // Bearer remove
  if (token.startsWith("Bearer ")) {
    token = token.slice(7, token.length);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");

    // 🔥 attach user
    req.user = decoded;

    // 🔥 ADMIN CHECK
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Access denied (Admin only)" });
    }

    next();
  } catch (err) {
    console.error("TOKEN ERROR:", err.message);
    return res.status(403).json({ msg: "Invalid token" });
  }
};