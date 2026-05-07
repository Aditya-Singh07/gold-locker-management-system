import { useEffect, useState } from "react";
import axios from "axios";

export default function Topbar() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3002/api/notifications",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const markRead = async (id) => {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:3002/api/notifications/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    fetchNotifications();
  };

  const unread = notifications.filter(n => !n.is_read).length;

  return (
    <div style={topbar}>
      
      <input placeholder="Search..." style={search} />

      <div style={right}>

        {/* 🔔 BELL */}
        <div style={bellBox} onClick={() => setOpen(!open)}>
          🔔 {unread}
        </div>

        {/* DROPDOWN */}
        {open && (
          <div style={dropdown}>
            {notifications.length === 0 ? (
              <p>No notifications</p>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #334155",
                    cursor: "pointer",
                    background: n.is_read ? "#0f172a" : "#1e293b"
                  }}
                  onClick={() => markRead(n.id)}
                >
                  {n.message}
                </div>
              ))
            )}
          </div>
        )}

        <div>Aditya</div>
      </div>
    </div>
  );
}

/* STYLES */

const topbar = {
  position: "fixed",
  top: 0,
  left: "200px",
  right: 0,
  height: "70px",
  background: "#020617",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 20px",
  zIndex: 100
};

const search = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  width: "300px"
};

const right = {
  display: "flex",
  gap: "20px",
  alignItems: "center",
  position: "relative"
};

const bellBox = {
  background: "#1e293b",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer"
};

const dropdown = {
  position: "absolute",
  top: "50px",
  right: "0",
  width: "250px",
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "10px"
};