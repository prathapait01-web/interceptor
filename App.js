import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate, Outlet } from "react-router-dom";
import routes from "./Routes";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "15px 20px",
        background: "#f9fafb",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/settings">Settings</Link>
      <Link to="/products">Products</Link>

      {token ? (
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
      ) : (
        <Link
          to="/login"
          style={{
            marginLeft: "auto",
            background: "#4f46e5",
            color: "white",
            padding: "6px 12px",
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          Login
        </Link>
      )}
    </nav>
  );
}

function ProtectedLayout() {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export default function App() {
  return (
    <Router>
      
      <Navbar />

      <Routes>
        {routes.map((route, i) =>
          route.children ? (
            <Route key={i} element={<ProtectedLayout />}>
              {route.children.map((child, j) => (
                <Route key={j} path={child.path} element={child.element} />
              ))}
            </Route>
          ) : (
            <Route key={i} path={route.path} element={route.element} />
          )
        )}
      </Routes>
    </Router>
  );
}
