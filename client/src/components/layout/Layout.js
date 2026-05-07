import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function Layout({ children }) {
  return (
    <div style={styles.container}>

      <Sidebar />

      <div style={styles.main}>
        <Topbar />
        <div style={styles.content}>
          {children}
        </div>
      </div>

    </div>
  );
}

export default Layout;   // ✅ IMPORTANT (yahi hona chahiye)

const styles = {
  container: {
    display: "flex",
    background: "#020617",
    minHeight: "100vh"
  },

  main: {
    flex: 1,
    marginLeft: "200px",
    paddingTop: "70px"
  },

  content: {
    padding: "20px"
  }
};

/* OPTIONAL NAV STYLES */
export const navItem = {
  padding: "12px 16px",
  cursor: "pointer",
  borderRadius: "8px",
  transition: "0.3s"
};

export const navItemActive = {
  padding: "12px 16px",
  cursor: "pointer",
  borderRadius: "8px",
  background: "linear-gradient(90deg, #3b82f6, #9333ea)",
  color: "white",
  boxShadow: "0 0 15px rgba(59,130,246,0.5)",
  transition: "0.3s"
};