import { useState } from "react";
import Layout from "../../components/layout/Layout";

export default function Settings() {
  const [name, setName] = useState(
    localStorage.getItem("name") || "Aditya"
  );

  const [avatar, setAvatar] = useState(
    localStorage.getItem("avatar") ||
      "https://i.pravatar.cc/150?img=12"
  );

  const handleSave = () => {
    localStorage.setItem("name", name);
    localStorage.setItem("avatar", avatar);

    alert("✅ Profile updated");
  };

  return (
    <Layout>
      <div style={page}>

        <h1>Settings ⚙️</h1>

        <div style={card}>

          {/* 🔹 AVATAR */}
          <div style={section}>
            <h3>Profile Photo</h3>

            <img src={avatar} alt="avatar" style={img} />

            <input
              type="text"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              placeholder="Paste image URL"
              style={input}
            />
          </div>

          {/* 🔹 NAME */}
          <div style={section}>
            <h3>Name</h3>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={input}
            />
          </div>

          {/* 🔹 SAVE */}
          <button style={btn} onClick={handleSave}>
            Save Changes
          </button>

        </div>

      </div>
    </Layout>
  );
}

/* STYLES */

const page = {
  padding: "20px",
  color: "white"
};

const card = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  marginTop: "20px",
  maxWidth: "500px"
};

const section = {
  marginBottom: "20px"
};

const img = {
  width: "100px",
  height: "100px",
  borderRadius: "50%",
  marginBottom: "10px"
};

const input = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#0f172a",
  color: "white"
};

const btn = {
  background: "#3b82f6",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "8px",
  cursor: "pointer",
  width: "100%"
};