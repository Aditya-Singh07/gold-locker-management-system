import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={styles.sidebar}>

      <h2 style={styles.logo}>💰 Gold Locker</h2>

      <NavLink to="/dashboard" style={styles.link}>
        Dashboard
      </NavLink>

      <NavLink to="/locker" style={styles.link}>
        My Locker
      </NavLink>

      <NavLink to="/transactions" style={styles.link}>
        Transactions
      </NavLink>

      {/* ✅ NEW ADD */}
      <NavLink to="/create-locker" style={styles.link}>
        Create Locker
      </NavLink>

      <NavLink to="/reports" style={styles.link}>
        Reports
      </NavLink>

      <NavLink to="/settings" style={styles.link}>
        Settings
      </NavLink>

      <NavLink to="/admin" style={styles.link}>
        Admin
      </NavLink>

    </div>
  );
}

const styles = {
  sidebar: {
    width: "200px",
    height: "100vh",
    position: "fixed",
    left: 0,
    top: 0,
    background: "#020617",
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "18px"
  },

  logo: {
    color: "#FFD700",
    fontSize: "18px",
    marginBottom: "15px"
  },

  link: {
    color: "#cbd5e1",
    textDecoration: "none",
    padding: "10px",
    borderRadius: "8px"
  }
};