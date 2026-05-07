import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// ✅ ALL IMPORTS
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword"; // 🔥 NEW

import Dashboard from "./pages/Dashboard/Dashboard";
import MyLocker from "./pages/Locker/MyLocker";
import Transactions from "./pages/transactions/Transactions";
import Reports from "./pages/Reports/Reports";
import Settings from "./pages/Settings/Settings";
import Admin from "./pages/Admin/Admin";
import CreateLocker from "./pages/CreateLocker";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Toaster />

      <Routes>

        {/* PUBLIC */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔥 FORGOT PASSWORD */}
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* 🔥 RESET PASSWORD */}
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* PROTECTED */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/locker"
          element={
            <ProtectedRoute>
              <MyLocker />
            </ProtectedRoute>
          }
        />

        <Route
          path="/transactions"
          element={
            <ProtectedRoute>
              <Transactions />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />

        {/* CREATE LOCKER */}
        <Route
          path="/create-locker"
          element={
            <ProtectedRoute>
              <CreateLocker />
            </ProtectedRoute>
          }
        />

        {/* DEFAULT */}
        <Route path="*" element={<Login />} />

      </Routes>
    </Router>
  );
}

export default App;