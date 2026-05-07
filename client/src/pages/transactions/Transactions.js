import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3002/api/transactions",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTransactions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredData = transactions.filter((t) => {
    const matchesFilter =
      filter === "all" || t.type === filter;

    const matchesSearch =
      t.type.toLowerCase().includes(search.toLowerCase()) ||
      String(t.amount).includes(search);

    return matchesFilter && matchesSearch;
  });

  return (
    <Layout>
      <div style={page}>

        {/* 🔥 COINS BACKGROUND */}
        <div style={coin}></div>
        <div style={{ ...coin, left: "30%", top: "60%" }}></div>
        <div style={{ ...coin, left: "70%", top: "40%" }}></div>

        <h1 style={title}>💰 Transactions</h1>

        {/* 🔍 SEARCH */}
        <input
          placeholder="🔍 Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchBox}
        />

        {/* 🔹 FILTERS */}
        <div style={filterBox}>
          <button
            style={filter === "all" ? activeBtn : btn}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            style={filter === "deposit" ? activeBtn : btn}
            onClick={() => setFilter("deposit")}
          >
            Deposit
          </button>

          <button
            style={filter === "withdraw" ? activeBtn : btn}
            onClick={() => setFilter("withdraw")}
          >
            Withdraw
          </button>
        </div>

        {/* 🔹 TABLE */}
        <div style={card}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Type</th>
                <th style={th}>Amount</th>
                <th style={th}>Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan="3" style={{ textAlign: "center", padding: "20px" }}>
                    No transactions found
                  </td>
                </tr>
              ) : (
                filteredData.map((t) => (
                  <tr key={t.id} style={rowHover}>
                    <td style={td}>
                      <span
                        style={{
                          color:
                            t.type === "deposit" ? "#22c55e" : "#ef4444",
                          fontWeight: "bold"
                        }}
                      >
                        {t.type.toUpperCase()}
                      </span>
                    </td>

                    <td style={td}>
                      {t.type === "deposit" ? "+" : "-"} {t.amount} g
                    </td>

                    <td style={td}>
                      {new Date(t.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </Layout>
  );
}

/* 🔥 STYLES (UPGRADED UI) */

const page = {
  padding: "20px",
  color: "white",
  position: "relative",
  minHeight: "100vh",
  background: "#020617"
};

const title = {
  color: "gold",
  marginBottom: "10px"
};

const searchBox = {
  marginTop: "15px",
  padding: "10px",
  width: "300px",
  borderRadius: "8px",
  border: "1px solid #333",
  background: "transparent",
  color: "white"
};

const filterBox = {
  display: "flex",
  gap: "10px",
  marginTop: "15px"
};

const btn = {
  padding: "8px 14px",
  borderRadius: "8px",
  border: "1px solid gold",
  background: "transparent",
  color: "gold",
  cursor: "pointer"
};

const activeBtn = {
  ...btn,
  background: "gold",
  color: "black"
};

const card = {
  background: "linear-gradient(145deg, #020617, #0f172a)",
  marginTop: "20px",
  borderRadius: "16px",
  padding: "20px",
  border: "1px solid rgba(255, 215, 0, 0.3)",
  boxShadow: "0 0 30px rgba(255, 215, 0, 0.1)"
};

const table = {
  width: "100%",
  borderCollapse: "collapse"
};

const th = {
  textAlign: "left",
  padding: "10px",
  borderBottom: "1px solid #1e293b",
  color: "#aaa"
};

const td = {
  padding: "12px 10px",
  borderBottom: "1px solid #1e293b"
};

const rowHover = {
  transition: "0.3s"
};

const coin = {
  position: "absolute",
  width: "10px",
  height: "10px",
  background: "gold",
  borderRadius: "50%",
  opacity: 0.3,
  top: "20%",
  left: "10%",
  animation: "float 6s infinite linear"
};