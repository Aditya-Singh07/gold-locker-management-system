export default function SummaryCards() {
  return (
    <div style={styles.grid}>

      <Card title="Total Gold" value="152.35 g" sub="₹ 12,45,230" />
      <Card title="Locker Number" value="GL-2024-5689" sub="Premium Locker" />
      <Card title="Total Value" value="₹ 12,45,230" sub="Current value" />
      <Card title="Gold Price" value="₹ 7,852" sub="24K / 10g" />

    </div>
  );
}

function Card({ title, value, sub }) {
  return (
    <div style={styles.card}>
      <p style={styles.title}>{title}</p>
      <h2 style={styles.value}>{value}</h2>
      <p style={styles.sub}>{sub}</p>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
    gap: "20px",
    marginBottom: "20px"
  },

  card: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "14px",
    color: "white"
  },

  title: { color: "#94a3b8" },
  value: { margin: "5px 0" },
  sub: { color: "#64748b" }
};