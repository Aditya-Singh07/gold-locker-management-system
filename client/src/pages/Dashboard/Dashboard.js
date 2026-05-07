import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid
} from "recharts";

import axios from "axios";
import Layout from "../../components/layout/Layout";
import { useEffect, useState } from "react";
import jsPDF from "jspdf";

export default function Dashboard() {
  const [data, setData] = useState({
    balance: 0,
    totalTransactions: 0,
    chartData: [],
    latestTransactions: []
  });

  const [chart, setChart] = useState([]);
  const [countChart, setCountChart] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("deposit");

  useEffect(() => {
    fetchData();
    fetchTransactions();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3002/api/dashboard",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setData({
        balance: res.data.totalGold,
        totalTransactions: res.data.totalTransactions,
        chartData: [],
        latestTransactions: res.data.recentTransactions || []
      });

    } catch (err) {
      console.error(err);
    }
  };

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3002/api/transactions",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const formatted = res.data.map((t, index) => ({
        name: `T${index + 1}`,
        deposit: t.type === "deposit" ? t.amount : 0,
        withdraw: t.type === "withdraw" ? t.amount : 0
      }));

      setChart(formatted);

      let depositCount = 0;
      let withdrawCount = 0;

      res.data.forEach((t) => {
        if (t.type === "deposit") depositCount++;
        else withdrawCount++;
      });

      setCountChart([
        { name: "Deposits", value: depositCount },
        { name: "Withdrawals", value: withdrawCount }
      ]);

    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      const url =
        type === "deposit"
          ? "http://localhost:3002/api/locker/deposit"
          : "http://localhost:3002/api/locker/withdraw";

      await axios.post(
        url,
        { amount: Number(amount) },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setShowModal(false);
      setAmount("");
      fetchData();
      fetchTransactions();

    } catch (err) {
      alert("❌ Failed");
    }
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Gold Locker Statement", 20, 20);

    data.latestTransactions?.forEach((t, i) => {
      doc.text(`${t.type} - ${t.amount}g`, 20, 40 + i * 10);
    });

    doc.save("statement.pdf");
  };

  return (
    <Layout>
      <div style={page}>

        <div style={header}>
          <h1>🚀 Welcome back, Aditya</h1>

          <div style={actions}>
            <button style={depositBtn} onClick={() => {
              setType("deposit");
              setShowModal(true);
            }}>
              ➕ Deposit
            </button>

            <button style={withdrawBtn} onClick={() => {
              setType("withdraw");
              setShowModal(true);
            }}>
              ➖ Withdraw
            </button>

            <button style={downloadBtn} onClick={downloadPDF}>
              📄 PDF
            </button>
          </div>
        </div>

        <div style={grid}>
          <div style={cardHover}>
            <h3>💰 Total Gold</h3>
            <h2>{data.balance} g</h2>
          </div>

          <div style={cardHover}>
            <h3>📊 Transactions</h3>
            <h2>{data.totalTransactions}</h2>
          </div>

          <div style={cardHover}>
            <h3>💎 Value</h3>
            <h2>₹ {Math.round(data.balance * 7852)}</h2>
          </div>
        </div>

        {/* GRAPH 1 */}
        <div style={cardHover}>
          <h3>📈 Gold Activity</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chart}>
              <CartesianGrid stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="deposit" fill="#22c55e" radius={[5,5,0,0]} />
              <Bar dataKey="withdraw" fill="#ef4444" radius={[5,5,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* GRAPH 2 */}
        <div style={cardHover}>
          <h3>📊 Transaction Count</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={countChart}>
              <CartesianGrid stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={cardHover}>
          <h3>🧾 Recent Transactions</h3>

          {data.latestTransactions?.map((t, i) => (
            <p key={i} style={{
              color: t.type === "deposit" ? "#22c55e" : "#ef4444",
              transition: "0.3s"
            }}>
              {t.type === "deposit" ? "+" : "-"} {t.amount} g
            </p>
          ))}
        </div>

        {showModal && (
          <div style={modalOverlay}>
            <div style={modal}>
              <h2>{type === "deposit" ? "Deposit Gold" : "Withdraw Gold"}</h2>

              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={input}
              />

              <button style={submitBtn} onClick={handleSubmit}>
                Submit
              </button>

              <button style={closeBtn} onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
}

/* 🔥 PREMIUM UI */
const page = { padding: "20px", color: "white", background: "#020617" };

const header = { display: "flex", justifyContent: "space-between", alignItems: "center" };

const actions = { display: "flex", gap: "10px" };

const depositBtn = { background: "#22c55e", padding: "10px", border: "none", borderRadius: "8px", color: "white" };

const withdrawBtn = { background: "#ef4444", padding: "10px", border: "none", borderRadius: "8px", color: "white" };

const downloadBtn = { background: "#3b82f6", padding: "10px", border: "none", borderRadius: "8px", color: "white" };

const grid = { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "20px" };

const cardHover = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  marginTop: "20px",
  transition: "0.3s",
  cursor: "pointer"
};

const modalOverlay = { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.7)", display: "flex", justifyContent: "center", alignItems: "center" };

const modal = { background: "#1e293b", padding: "30px", borderRadius: "12px", width: "300px" };

const input = { width: "100%", padding: "10px", marginTop: "15px", borderRadius: "8px", border: "none" };

const submitBtn = { marginTop: "15px", width: "100%", padding: "10px", background: "#22c55e", border: "none", borderRadius: "8px", color: "white" };

const closeBtn = { marginTop: "10px", width: "100%", padding: "10px", background: "#334155", border: "none", borderRadius: "8px", color: "white" };