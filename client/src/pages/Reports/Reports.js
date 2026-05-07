import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Legend
} from "recharts";
import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";

export default function Reports() {
  const [data, setData] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3002/api/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!data) {
    return <div style={{ color: "white", padding: "20px" }}>Loading...</div>;
  }

  const pieData = [
    { name: "Gold", value: data.balance },
    { name: "Invested Value", value: data.balance * 0.7 }
  ];

  const COLORS = ["url(#goldGradient)", "url(#blueGradient)"];

  return (
    <Layout>
      <div style={page}>

        <h1>Reports 📊</h1>

        {/* 🔹 SUMMARY */}
        <div style={grid}>
          <div style={card}>
            <h3>Total Gold</h3>
            <h2>{data.balance} g</h2>
          </div>

          <div style={card}>
            <h3>Total Transactions</h3>
            <h2>{data.totalTransactions}</h2>
          </div>

          <div style={card}>
            <h3>Estimated Value</h3>
            <h2>₹ {Math.round(data.balance * 7852)}</h2>
          </div>
        </div>

        {/* 🔹 AREA CHART */}
        <div style={card}>
          <h3>Gold Growth (Area Chart)</h3>

          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data.chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Area
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* 🔥 PREMIUM DONUT CHART */}
        <div style={card}>
          <h3>Gold Distribution</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>

              {/* 🔥 GRADIENTS */}
              <defs>
                <linearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#facc15" />
                  <stop offset="100%" stopColor="#eab308" />
                </linearGradient>

                <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1d4ed8" />
                </linearGradient>
              </defs>

              <Pie
                data={pieData}
                dataKey="value"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={5}
                activeIndex={activeIndex}
                onMouseEnter={(_, index) => setActiveIndex(index)}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />

              {/* 🔥 CENTER TEXT */}
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="18"
                fontWeight="bold"
              >
                {data.balance}g
              </text>

            </PieChart>
          </ResponsiveContainer>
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

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
  marginTop: "20px"
};

const card = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  marginTop: "20px"
};