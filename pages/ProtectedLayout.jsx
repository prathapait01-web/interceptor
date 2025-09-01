import React from "react";
import { Outlet, Navigate, Link, useNavigate } from "react-router-dom";

export default function ProtectedLayout() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" replace />;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          gap: "20px",
          padding: "20px",
          background: "#f9fafb",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/settings">Settings</Link>
        <Link to="/products">Products</Link>
        <button
          onClick={handleLogout}
          style={{
            marginLeft: "auto",
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </nav>

      {/* All protected children */}
      <Outlet />
    </div>
  );
}
