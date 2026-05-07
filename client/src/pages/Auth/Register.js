import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3002/api/auth/register", form);
      alert("Registered Successfully ✅");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Register Failed ❌");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">
        <h2>✨ Create Account</h2>
        <p className="sub">Start your gold journey today</p>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="👤 Enter your name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder="📧 Enter your email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="🔒 Enter your password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <button type="submit" className="gold-btn">
            Register →
          </button>

          <p className="switch">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Login</span>
          </p>

        </form>
      </div>
    </div>
  );
}