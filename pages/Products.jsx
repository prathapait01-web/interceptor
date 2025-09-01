import React, { useEffect, useState } from "react";
import axiosInstance from "../axiosInstance";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosInstance
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch products. Please login again.");
      });
  }, []);

  
  const containerStyle = {
    minHeight: "100vh",
    padding: "40px",
    background: "linear-gradient(135deg, #f3f4f6, #e0f2fe)",
  };

  const headingStyle = {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: "30px",
    textAlign: "center",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    transition: "transform 0.3s, box-shadow 0.3s",
  };

  const cardHoverStyle = {
    transform: "translateY(-5px)",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
  };

  const imageStyle = {
    height: "120px",
    width: "120px",
    objectFit: "contain",
    marginBottom: "15px",
    borderRadius: "10px",
  };

  const titleStyle = {
    fontSize: "16px",
    fontWeight: "600",
    color: "#111827",
    marginBottom: "10px",
  };

  const priceStyle = {
    fontSize: "14px",
    fontWeight: "bold",
    color: "#4f46e5",
  };

  const laptop = "https://www.bing.com/th/id/OIP.tRyIFcoT8ZwtWKd6EVTUrgHaE8?w=241&h=211&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.5&pid=3.1&rm=3";


  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Products</h2>
      {error && (
        <p style={{ color: "red", textAlign: "center", marginBottom: "20px" }}>
          {error}
        </p>
      )}
      <div style={gridStyle}>
        {products.map((p) => (
          <div
            key={p.id || p._id}
            style={cardStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
          >
            <img
              src={p.image || laptop}
              alt={p.name}
              style={imageStyle}
            />
            <h3 style={titleStyle}>{p.name}</h3>
            {p.price && <p style={priceStyle}>${p.price}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
