import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import toast from "react-hot-toast";
import BranchMap from "../../components/BranchMap"; // ✅ NEW

export default function Admin() {
  const [users, setUsers] = useState([]);

  // SYSTEM STATS
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalLockers: 0,
    totalGold: 0
  });

  // LOCKERS
  const [lockers, setLockers] = useState([]);

  // 🔥 NEW: BRANCHES
  const [branches, setBranches] = useState([]);

  // SEARCH + PAGINATION
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  useEffect(() => {
    fetchUsers();
    fetchStats();
    fetchLockers();
    fetchBranches(); // ✅ NEW
  }, []);

  const fetchUsers = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get(
        "http://localhost:3002/api/admin/users",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setUsers(res.data);
    } catch (err) {
      toast.error("Failed to load users");
    }
  };

  const fetchStats = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get(
        "http://localhost:3002/api/admin/stats",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchLockers = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get(
        "http://localhost:3002/api/admin/lockers",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setLockers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 NEW: FETCH BRANCHES
  const fetchBranches = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get(
        "http://localhost:3002/api/admin/branches",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setBranches(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // FILTER
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  // DELETE
  const deleteUser = async (id) => {
    const confirm = window.confirm("Delete this user?");
    if (!confirm) return;

    const token = localStorage.getItem("token");

    try {
      await axios.delete(
        `http://localhost:3002/api/admin/users/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      toast.success("User deleted");
      fetchUsers();
      fetchStats();
      fetchLockers();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  // ROLE CHANGE
  const changeRole = async (id, role) => {
    const token = localStorage.getItem("token");

    try {
      await axios.put(
        `http://localhost:3002/api/admin/users/${id}/role`,
        { role },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      toast.success("Role updated");
      fetchUsers();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  return (
    <Layout>
      <div style={page}>
        <h1>Admin Panel 🛡️</h1>

        {/* STATS */}
        <div style={grid}>
          <div style={card}>
            <h3>Total Users</h3>
            <h2>{stats.totalUsers}</h2>
          </div>

          <div style={card}>
            <h3>Total Lockers</h3>
            <h2>{stats.totalLockers}</h2>
          </div>

          <div style={card}>
            <h3>Total Gold</h3>
            <h2>{stats.totalGold} g</h2>
          </div>
        </div>

        {/* SEARCH */}
        <input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchInput}
        />

        {/* USERS TABLE */}
        <div style={card}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Name</th>
                <th style={th}>Email</th>
                <th style={th}>Role</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentUsers.map((u) => (
                <tr key={u.id}>
                  <td style={td}>{u.id}</td>
                  <td style={td}>{u.name}</td>
                  <td style={td}>{u.email}</td>

                  <td style={td}>
                    <select
                      value={u.role}
                      style={select}
                      onChange={(e) =>
                        changeRole(u.id, e.target.value)
                      }
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>

                  <td style={td}>
                    <button
                      style={delBtn}
                      onClick={() => deleteUser(u.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* PAGINATION */}
          <div style={pagination}>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                style={{
                  ...pageBtn,
                  background:
                    currentPage === i + 1 ? "#3b82f6" : "#1e293b"
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* LOCKERS TABLE */}
        <div style={card}>
          <h2>All Lockers 🏦</h2>

          <table style={table}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>User</th>
                <th style={th}>Email</th>
                <th style={th}>Branch</th>
                <th style={th}>Gold</th>
                <th style={th}>Created</th>
              </tr>
            </thead>

            <tbody>
              {lockers.map((l) => (
                <tr key={l.id}>
                  <td style={td}>{l.id}</td>
                  <td style={td}>{l.user_name}</td>
                  <td style={td}>{l.email}</td>
                  <td style={td}>{l.branch}</td>
                  <td style={td}>{l.balance} g</td>
                  <td style={td}>
                    {new Date(l.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 🔥 NEW: BRANCH MAP */}
        <div style={card}>
          <h2>Branch Locations 🗺️</h2>
          <BranchMap branches={branches} />
        </div>

      </div>
    </Layout>
  );
}

/* STYLES (same as before) */
const page = { padding: "20px", color: "white" };
const card = { background: "#1e293b", padding: "20px", borderRadius: "12px", marginTop: "20px" };
const grid = { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "20px" };
const searchInput = { padding: "10px", marginTop: "20px", borderRadius: "8px", border: "none", background: "#0f172a", color: "white", width: "250px" };
const table = { width: "100%", borderCollapse: "collapse" };
const th = { padding: "12px", borderBottom: "1px solid #334155", textAlign: "left" };
const td = { padding: "12px", borderBottom: "1px solid #334155" };
const delBtn = { background: "#ef4444", color: "white", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" };
const select = { padding: "6px", borderRadius: "6px", background: "#020617", color: "white", border: "1px solid #334155" };
const pagination = { marginTop: "20px" };
const pageBtn = { margin: "5px", padding: "6px 12px", borderRadius: "6px", border: "none", color: "white", cursor: "pointer" };