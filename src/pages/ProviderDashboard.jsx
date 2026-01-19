import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import providerStats from "../data/providerStats.json";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function ProviderDashboard({ setUser }) {
  const [stats, setStats] = useState(null);
  const [showDaily, setShowDaily] = useState(false);
  const [showTasks, setShowTasks] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setStats(providerStats);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  if (!stats) return <div>Loading...</div>;

  // Safe access
  const dailyStats = stats.servicesPosted?.[0]?.dailyStats ?? [];

  const totalEarnings = dailyStats.reduce(
    (sum, d) => sum + d.earnings,
    0
  );

  const completed = dailyStats.reduce(
    (sum, d) => sum + d.completedOrders,
    0
  );

  const pending = dailyStats.reduce(
    (sum, d) => sum + d.pendingOrders,
    0
  );

  return (
    <>
      <Navbar onLogout={handleLogout} role="provider" />

      <div style={{ padding: "20px" }}>
        <h2>👨‍💻 Provider Dashboard</h2>
        <p><strong>Name:</strong> {stats.name}</p>

        {/* ================= STATS CARDS ================= */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginTop: "20px"
          }}
        >
          <div className="card">
            <div className="card-header bg-green">Total Earnings</div>
            💰 {totalEarnings} ETH
          </div>

          <div className="card">
            <div className="card-header bg-blue">Completed Jobs</div>
            ✅ {completed}
          </div>

          <div className="card">
            <div className="card-header bg-orange">Pending Jobs</div>
            ⏳ {pending}
          </div>

          <div className="card">
            <div className="card-header bg-purple">Active Days</div>
            📅 {dailyStats.length}
          </div>

          
        </div>

        {/* ================= CHART ================= */}
        <div style={{ marginTop: "40px" }}>
          <h3>📈 Earnings Trend (30 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" hide />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="earnings"
                stroke="#0d6efd"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ================= BUTTONS ================= */}
        <div style={{ marginTop: "30px" }}>
          <button
            onClick={() => setShowDaily(!showDaily)}
            style={btnStyle}
          >
            {showDaily ? "❌ Hide Daily Details" : "📅 View Daily Details"}
          </button>

          <button
            onClick={() => setShowTasks(!showTasks)}
            style={{ ...btnStyle, marginLeft: "10px", background: "#198754" }}
          >
            {showTasks ? "❌ Hide Tasks" : "🧾 View Tasks"}
          </button>
        </div>

        {/* ================= DAILY TABLE ================= */}
        {showDaily && (
          <div style={{ marginTop: "30px", overflowX: "auto" }}>
            <h3>📅 Daily Performance</h3>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Completed</th>
                  <th>Pending</th>
                  <th>Cancelled</th>
                  <th>Earnings</th>
                </tr>
              </thead>
              <tbody>
                {dailyStats.map(d => (
                  <tr key={d.date}>
                    <td>{d.date}</td>
                    <td>{d.completedOrders}</td>
                    <td>{d.pendingOrders}</td>
                    <td>{d.cancelledOrders}</td>
                    <td>{d.earnings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ================= TASK LIST ================= */}
        {showTasks && (
          <div style={{ marginTop: "30px", overflowX: "auto" }}>
            <h3>🧾 Task Listing</h3>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Service</th>
                  <th>Client</th>
                  <th>Status</th>
                  <th>Price</th>
                  <th>Delivery</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.orders.map(order => {
                  const service = stats.servicesPosted.find(
                    s => s.id === order.serviceId
                  );
                  return (
                    <tr key={order.orderId}>
                      <td>{order.orderId}</td>
                      <td>{service?.title}</td>
                      <td>{order.client}</td>
                      <td>{order.status}</td>
                      <td>{order.price} ETH</td>
                      <td>{order.deliveryDays} days</td>
                      <td>{order.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

/* ================= STYLES ================= */

const btnStyle = {
  padding: "10px 16px",
  background: "#0d6efd",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "10px"
};
