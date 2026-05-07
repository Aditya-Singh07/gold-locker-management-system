import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function ResetPassword() {
  const [form, setForm] = useState({
    token: "",
    newPassword: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:3002/api/auth/reset-password",
        form
      );

      alert("Password updated successfully ✅");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.msg || "Error ❌");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">
        <h2>🔐 Reset Password</h2>
        <p className="sub">Enter token & create new password</p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="🔑 Enter reset token"
            value={form.token}
            onChange={(e) =>
              setForm({ ...form, token: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="🆕 Enter new password"
            value={form.newPassword}
            onChange={(e) =>
              setForm({ ...form, newPassword: e.target.value })
            }
            required
          />

          <button type="submit" className="gold-btn">
            Update Password →
          </button>

        </form>
      </div>
    </div>
  );
}