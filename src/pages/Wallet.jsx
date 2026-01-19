import { useState, useEffect } from "react";

export default function Wallet() {
  const [network, setNetwork] = useState("Ethereum Mainnet");
  const [copied, setCopied] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const username = user?.username || "provider";

  // Fake wallet data (demo)
  const walletAddress = "0x8A3F...92B1";

  const coins = [
    { name: "Ethereum", symbol: "ETH", balance: 3.45 },
    { name: "Tether", symbol: "USDT", balance: 1200 },
    { name: "Bitcoin", symbol: "BTC", balance: 0.052 },
  ];

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={container}>
      {/* Header */}
      <div style={header}>
        <h2>💼 Crypto Wallet</h2>
        <select
          value={network}
          onChange={(e) => setNetwork(e.target.value)}
          style={networkSelect}
        >
          <option>Ethereum Mainnet</option>
          <option>Polygon</option>
          <option>Binance Smart Chain</option>
          <option>Arbitrum</option>
        </select>
      </div>

      {/* Wallet Card */}
      <div style={walletCard}>
        <p style={{ opacity: 0.8 }}>Wallet Address</p>
        <div style={addressRow}>
          <span>{walletAddress}</span>
          <button onClick={copyAddress} style={copyBtn}>
            {copied ? "✅" : "📋"}
          </button>
        </div>
      </div>

      {/* Actions */}
      <div style={actions}>
        <button style={sendBtn}>⬆ Send</button>
        <button style={receiveBtn}>⬇ Receive</button>
      </div>

      {/* Assets */}
      <h3 style={{ marginTop: "25px" }}>Assets</h3>
      <div>
        {coins.map((coin, i) => (
          <div key={i} style={coinRow}>
            <div>
              <strong>{coin.symbol}</strong>
              <p style={{ fontSize: "12px", opacity: 0.7 }}>{coin.name}</p>
            </div>
            <strong>{coin.balance}</strong>
          </div>
        ))}
      </div>

      {/* Crazy-looking disclaimer */}
      <p style={footerText}>
        🔐 This is a demo wallet UI. No real funds are involved.
      </p>
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  maxWidth: "420px",
  margin: "40px auto",
  padding: "20px",
  borderRadius: "15px",
  background: "linear-gradient(180deg, #0d6efd, #6610f2)",
  color: "white",
  boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const networkSelect = {
  padding: "5px",
  borderRadius: "5px",
  border: "none",
};

const walletCard = {
  backgroundColor: "rgba(255,255,255,0.15)",
  padding: "15px",
  borderRadius: "10px",
  marginTop: "20px",
};

const addressRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const copyBtn = {
  border: "none",
  background: "transparent",
  color: "white",
  fontSize: "18px",
  cursor: "pointer",
};

const actions = {
  display: "flex",
  gap: "10px",
  marginTop: "20px",
};

const sendBtn = {
  flex: 1,
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#dc3545",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

const receiveBtn = {
  flex: 1,
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#198754",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

const coinRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  backgroundColor: "rgba(255,255,255,0.15)",
  padding: "12px",
  borderRadius: "8px",
  marginTop: "10px",
};

const footerText = {
  fontSize: "11px",
  textAlign: "center",
  marginTop: "20px",
  opacity: 0.8,
};
