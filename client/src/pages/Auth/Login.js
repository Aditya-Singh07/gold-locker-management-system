import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3002/api/auth/login",
        form
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Success ✅");
      navigate("/dashboard");

    } catch (err) {
      alert(err.response?.data?.msg || "Login Failed ❌");
    }
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE */}
      <div
        className="login-left"
        style={{
          backgroundImage: "url('/login-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >

        {/* 🔥 PARTICLES */}
        <div className="particles"></div>

        {/* 🔥 FLOATING COINS */}
        <div className="coins">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="overlay">
          <h1>GOLD LOCKER</h1>
          <p>Secure Your Wealth, Secure Your Future</p>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">

        <div className="login-card">

          <h2>🔐 Welcome Back!</h2>
          <p className="sub">Login to access your gold locker</p>

          <form onSubmit={handleLogin}>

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
              placeholder="🔑 Enter your password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />

            <div className="options">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <span 
                  className="forgot"
                  onClick={() => navigate("/forgot-password")}
                >
                Forgot Password?
              </span>
            </div>

            <button type="submit" className="login-btn">
              Login →
            </button>

            <div className="divider">OR</div>

            <button
              type="button"
              className="signup-btn"
              onClick={() => navigate("/register")}
            >
              Create New Account
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}