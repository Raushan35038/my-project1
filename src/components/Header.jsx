import { useState } from "react";

export default function Header() {
  const [notifications] = useState([
    "Task 'React Website' is in progress",
    "Service delivered by Aarav Sharma",
    "Payment request received"
  ]);

  const [showNotif, setShowNotif] = useState(false);

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      backgroundColor: "#0d6efd",
      color: "white"
    }}>
      
      {/* Platform Name */}
      <h2 style={{ margin: 0 }}>DeFreeLance</h2>

      {/* Right Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>

        {/* List New Task */}
        <button
          style={buttonStyle}
          onClick={() => alert("Redirect to Create Task Page")}
        >
          ➕ List New Task
        </button>

        {/* Wallet */}
        <button
          style={buttonStyle}
          onClick={() => alert("Wallet Balance: 2.45 ETH")}
        >
          💰 Wallet
        </button>

        {/* Notifications */}
        <div style={{ position: "relative" }}>
          <button
            style={buttonStyle}
            onClick={() => setShowNotif(!showNotif)}
          >
            🔔
          </button>

          {showNotif && (
            <div style={{
              position: "absolute",
              right: 0,
              top: "45px",
              backgroundColor: "white",
              color: "#000",
              width: "260px",
              borderRadius: "8px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
              padding: "10px"
            }}>
              <strong>Notifications</strong>
              {notifications.map((n, i) => (
                <p key={i} style={{ fontSize: "0.85rem", margin: "8px 0" }}>
                  • {n}
                </p>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

const buttonStyle = {
  backgroundColor: "white",
  color: "#0d6efd",
  border: "none",
  borderRadius: "6px",
  padding: "6px 12px",
  cursor: "pointer",
  fontWeight: "600"
};
