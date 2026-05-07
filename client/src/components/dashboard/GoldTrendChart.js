import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

const data = [
  { m: "Jan", v: 4000 },
  { m: "Feb", v: 3000 },
  { m: "Mar", v: 5000 },
  { m: "Apr", v: 7000 },
  { m: "May", v: 6000 }
];

export default function GoldTrendChart() {
  return (
    <div style={styles.card}>
      <h3>Gold Value Trend</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="m" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="v"
            stroke="#06b6d4"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

const styles = {
  card: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "14px",
    color: "white"
  }
};