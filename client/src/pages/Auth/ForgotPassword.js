import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ ADD
import "./auth.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate(); // ✅ ADD

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3002/api/auth/forgot-password",
        { email }
      );

      alert(res.data.msg);

      // 🔥 AUTO REDIRECT FIX (MAIN LINE)
      navigate("/reset-password");

    } catch (err) {
      alert(err.response?.data?.msg || "Error ❌");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">
        <h2>🔑 Forgot Password</h2>
        <p className="sub">We’ll send you a reset link</p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="📧 Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="gold-btn">
            Send Reset Link →
          </button>

        </form>
      </div>
    </div>
  );
}