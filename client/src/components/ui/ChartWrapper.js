export default function ChartWrapper({ children }) {
  return (
    <div style={styles.chart}>
      {children}
    </div>
  );
}

const styles = {
  chart: {
    background: "rgba(30, 41, 59, 0.5)",
    backdropFilter: "blur(16px)",
    padding: "20px",
    borderRadius: "18px",
    marginTop: "20px",
    border: "1px solid rgba(255,255,255,0.08)"
  }
};