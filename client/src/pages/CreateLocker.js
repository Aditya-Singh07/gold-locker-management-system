import "../styles/createLocker.css";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function CreateLocker() {
  const [form, setForm] = useState({
    name: "",
    state: "",
    bank: "",
    gold: ""
  });

  const [loading, setLoading] = useState(false);

  // 🔥 DATA
  const branches = {
    Delhi: [
      { name: "HDFC", city: "Connaught Place", ifsc: "HDFC0001234" },
      { name: "SBI", city: "Karol Bagh", ifsc: "SBIN0005678" },
      { name: "ICICI", city: "Saket", ifsc: "ICIC0009123" }
    ],
    Mumbai: [
      { name: "Axis", city: "Andheri", ifsc: "UTIB0003344" },
      { name: "HDFC", city: "Bandra", ifsc: "HDFC0007788" },
      { name: "Kotak", city: "Dadar", ifsc: "KKBK0001122" }
    ],
    Noida: [
      { name: "PNB", city: "Sector 18", ifsc: "PUNB0004455" },
      { name: "SBI", city: "Sector 62", ifsc: "SBIN0007788" },
      { name: "ICICI", city: "Sector 137", ifsc: "ICIC0005566" }
    ]
  };

  // 🔥 SUBMIT (FIXED WITH TOKEN)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:3002/api/locker/create",
        {
          name: form.name,
          branch: `${form.state} ${form.bank}`,
          gold: form.gold
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success("Locker Created Successfully ✅");

      setForm({
        name: "",
        state: "",
        bank: "",
        gold: ""
      });

    } catch (err) {
      toast.error(err.response?.data?.msg || "Error ❌");
    } finally {
      setLoading(false);
    }
  };

  // 🔍 selected bank
  const selectedBank =
    form.state && form.bank
      ? branches[form.state].find((b) => b.name === form.bank)
      : null;

  return (
    <div className="create-container">

      {/* 🔥 COINS */}
      <div className="coin"></div>
      <div className="coin"></div>
      <div className="coin"></div>

      {/* FORM */}
      <div className="create-card">
        <h2>🔐 Create Locker</h2>
        <p className="sub">Secure your gold digitally</p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="👤 Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          <select
            value={form.state}
            onChange={(e) =>
              setForm({ ...form, state: e.target.value, bank: "" })
            }
            required
          >
            <option value="">🏦 Select State</option>
            {Object.keys(branches).map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>

          <select
            value={form.bank}
            onChange={(e) =>
              setForm({ ...form, bank: e.target.value })
            }
            required
            disabled={!form.state}
          >
            <option value="">🏦 Select Bank</option>
            {form.state &&
              branches[form.state].map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name} ({b.city})
                </option>
              ))
            }
          </select>

          <input
            type="number"
            placeholder="🪙 Initial Gold (g)"
            value={form.gold}
            onChange={(e) =>
              setForm({ ...form, gold: e.target.value })
            }
            required
          />

          <button
            type="submit"
            className="gold-btn"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Locker →"}
          </button>

        </form>
      </div>

      {/* RESULT */}
      <div className="branch-card">
        <h3>📍 Selected Branch</h3>

        <p>
          {form.state && form.bank
            ? `${form.state} ${form.bank}`
            : "Select a branch"}
        </p>

        {selectedBank && (
          <div style={{ marginTop: "10px", color: "#ccc", fontSize: "14px" }}>
            <p>🏦 Bank: {selectedBank.name}</p>
            <p>📍 City: {selectedBank.city}</p>
            <p>🔢 IFSC: {selectedBank.ifsc}</p>
          </div>
        )}

        {selectedBank && (
          <iframe
            title="map"
            width="100%"
            height="250"
            style={{
              border: "0",
              borderRadius: "12px",
              marginTop: "10px"
            }}
            src={`https://www.google.com/maps?q=${selectedBank.name} ${selectedBank.city} ${form.state}&output=embed`}
            loading="lazy"
          ></iframe>
        )}
      </div>

    </div>
  );
}