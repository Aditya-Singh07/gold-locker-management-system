import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";

export default function MyLocker() {
  const [locker, setLocker] = useState(null);

  useEffect(() => {
    fetchLocker();
  }, []);

  const fetchLocker = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3002/api/locker/my-locker",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setLocker(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Layout>
      <div style={page}>

        {/* GOLD PARTICLES */}
        <div style={coin}></div>
        <div style={{ ...coin, left: "60%", top: "70%" }}></div>

        <h1 style={title}>🔐 My Locker</h1>

        {!locker ? (
          <p>No Locker Found ⚠️</p>
        ) : (
          <>
            <div style={grid}>

              <div style={card}>
                <h3>Locker Info</h3>
                <p><b>Locker No:</b> {locker.locker_number}</p>
                
                {/* ✅ FIXED HERE */}
                <p><b>Name:</b> {locker.user_name}</p>

                <p><b>Branch:</b> {locker.branch}</p>
                <p><b>Status:</b> Active</p>
              </div>

              <div style={card}>
                <h3>Gold Holdings</h3>
                <p><b>Total Gold:</b> {locker.balance} g</p>
                <p><b>Value:</b> ₹ {locker.balance * 7800}</p>
                <p><b>Updated:</b> Just now</p>
              </div>

              <div style={card}>
                <h3>Security</h3>
                <p>PIN: Enabled</p>
                <p>Access: Secure</p>
                <p>Level: Premium</p>
              </div>

            </div>

            <div style={card}>
              <h3>Locker Features</h3>
              <p>✔ Digital Gold Storage</p>
              <p>✔ Secure Vault System</p>
              <p>✔ Real-time Tracking</p>
            </div>
          </>
        )}

      </div>
    </Layout>
  );
}

/* UI */

const page = {
  padding: "20px",
  color: "white",
  background: "#020617",
  minHeight: "100vh"
};

const title = {
  color: "gold",
  marginBottom: "20px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px"
};

const card = {
  background: "linear-gradient(145deg, #020617, #0f172a)",
  padding: "20px",
  borderRadius: "16px",
  border: "1px solid rgba(255,215,0,0.3)",
  boxShadow: "0 0 25px rgba(255,215,0,0.15)"
};

const coin = {
  position: "absolute",
  width: "10px",
  height: "10px",
  background: "gold",
  borderRadius: "50%",
  opacity: 0.3,
  top: "20%",
  left: "20%",
  animation: "float 6s infinite linear"
};