import React from "react";

export default function Navbar({ role, onLogout }) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#0d6efd",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "20px" }}>
        Freelance Crypto
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {role === "client" && (
          <button
            style={{
              padding: "8px 12px",
              borderRadius: "5px",
              backgroundColor: "#198754",
              border: "none",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
            onClick={() => alert("Showing your bookings history")}
          >
            📜 History
          </button>
        )}

        {role === "provider" && (
          <div
            style={{
              padding: "8px 12px",
              borderRadius: "5px",
              backgroundColor: "#ffc107",
              fontWeight: "bold",
            }}
          >
            💰 Wallet ₹0
          </div>
        )}

        <button
          onClick={onLogout}
          style={{
            padding: "8px 12px",
            borderRadius: "5px",
            backgroundColor: "#dc3545",
            border: "none",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
