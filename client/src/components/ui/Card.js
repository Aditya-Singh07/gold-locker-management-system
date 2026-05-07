export default function Card({ children }) {
  return (
    <div style={styles.card}>
      {children}
    </div>
  );
}

const styles = {
  card: {
    background: "rgba(30, 41, 59, 0.5)",
    backdropFilter: "blur(16px)",
    padding: "20px",
    borderRadius: "18px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
    border: "1px solid rgba(255,255,255,0.08)"
  }
};