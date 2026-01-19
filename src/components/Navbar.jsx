import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ role, onLogout }) {
  const navigate = useNavigate();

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
        {/* CLIENT */}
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

        {/* PROVIDER */}
        {role === "provider" && (
          <>
            {/* ✅ WALLET BUTTON (CLICKABLE) */}
            <div
              onClick={() => navigate("/wallet")}
              style={{
                padding: "8px 12px",
                borderRadius: "5px",
                backgroundColor: "#ffc107",
                fontWeight: "bold",
                cursor: "pointer",
              }}
              title="Open Wallet"
            >
              💰 Wallet ₹0
            </div>

            {/* ✅ LIST SERVICE */}
            <button
              onClick={() => navigate("/list-service")}
              style={{
                padding: "8px 12px",
                borderRadius: "5px",
                backgroundColor: "#28a745",
                border: "none",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              ➕ List Service
            </button>
          </>
        )}

        {/* LOGOUT */}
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
