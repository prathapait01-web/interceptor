// src/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  if (!isLoggedIn) return null; // hide navbar if not logged in

  const navStyle = {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "12px 30px",
    background: "linear-gradient(90deg, #4f46e5, #3b82f6)",
    color: "#fff",
    fontWeight: "600",
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "8px",
    transition: "0.3s",
  };

  const linkHover = {
    backgroundColor: "rgba(255,255,255,0.2)",
  };

  const logoutStyle = {
    marginLeft: "auto",
    padding: "8px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ef4444",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.3s",
  };

  return (
    <nav style={navStyle}>
      <Link
        style={linkStyle}
        to="/dashboard"
        onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHover)}
        onMouseLeave={(e) => Object.assign(e.currentTarget.style, linkStyle)}
      >
        Dashboard
      </Link>
      <Link
        style={linkStyle}
        to="/profile"
        onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHover)}
        onMouseLeave={(e) => Object.assign(e.currentTarget.style, linkStyle)}
      >
        Profile
      </Link>
      <Link
        style={linkStyle}
        to="/settings"
        onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHover)}
        onMouseLeave={(e) => Object.assign(e.currentTarget.style, linkStyle)}
      >
        Settings
      </Link>
      <Link
        style={linkStyle}
        to="/products"
        onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHover)}
        onMouseLeave={(e) => Object.assign(e.currentTarget.style, linkStyle)}
      >
        Products
      </Link>

      <button
        style={logoutStyle}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#dc2626")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ef4444")}
        onClick={handleLogout}
      >
        Logout
      </button>
    </nav>
  );
}
