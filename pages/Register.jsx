import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/auth/register", {
        name,
        email,
        password,
      });
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  // ---- Style objects ----
  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #a78bfa, #fbcfe8, #93c5fd)",
  };

  const formStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    backdropFilter: "blur(10px)",
    padding: "40px",
    borderRadius: "30px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
    width: "360px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const headingStyle = {
    fontSize: "28px",
    fontWeight: "800",
    color: "#1f2937",
    marginBottom: "30px",
    textAlign: "center",
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    marginBottom: "20px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: "16px",
    transition: "all 0.3s",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    fontSize: "16px",
    fontWeight: "700",
    color: "#fff",
    background: "linear-gradient(90deg, #8b5cf6, #ec4899)",
    cursor: "pointer",
    transition: "all 0.3s",
  };

  const buttonHoverStyle = {
    transform: "scale(1.05)",
    boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
  };

  const linkStyle = {
    color: "#7c3aed",
    fontWeight: "600",
    cursor: "pointer",
    marginLeft: "5px",
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleRegister}>
        <h2 style={headingStyle}>Create Account</h2>
        <input
          type="text"
          placeholder="Name"
          style={inputStyle}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          style={inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          style={inputStyle}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={(e) =>
            Object.assign(e.target.style, buttonHoverStyle)
          }
          onMouseLeave={(e) => Object.assign(e.target.style, buttonStyle)}
        >
          Register
        </button>
        <p style={{ marginTop: "20px", color: "#374151", fontSize: "14px" }}>
          Already have an account?
          <span style={linkStyle} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
