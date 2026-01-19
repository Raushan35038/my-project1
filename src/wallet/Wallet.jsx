import { useState, useEffect } from "react";

export default function Wallet() {
  const [balance, setBalance] = useState(0);
  const user = localStorage.getItem("user") || "client";

  useEffect(() => {
    const wallets = JSON.parse(localStorage.getItem("wallets")) || {};
    if (!wallets[user]) {
      wallets[user] = 5; // starting 5 ETH
      localStorage.setItem("wallets", JSON.stringify(wallets));
    }
    setBalance(wallets[user]);
  }, [user]);

  return (
    <div style={{
      border: "2px solid #0d6efd",
      padding: "20px",
      borderRadius: "10px",
      backgroundColor: "white",
      width: "250px"
    }}>
      <h4 style={{ color: "#0d6efd", marginBottom: "10px" }}>
        {user.charAt(0).toUpperCase() + user.slice(1)} Wallet
      </h4>
      <p style={{ fontSize: "18px", fontWeight: "bold" }}>Balance: {balance.toFixed(2)} ETH</p>
    </div>
  );
}
