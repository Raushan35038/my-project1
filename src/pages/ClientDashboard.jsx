import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ServiceCard from "../components/ServiceCard";
import demoServices from "../data/demoServices.json";

export default function ClientDashboard({ setUser }) {
  const [services, setServices] = useState([]);
  const [user, setUserState] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState({});
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUserState(storedUser);

    const storedServices = JSON.parse(localStorage.getItem("services")) || [];
    if (storedServices.length === 0) {
      localStorage.setItem("services", JSON.stringify(demoServices));
      setServices(demoServices);
    } else {
      setServices(storedServices);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const toggleCategory = (category) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const handleBook = (service) => {
    alert(`Booked service: ${service.title}`);
  };

  const categories = [...new Set(services.map((s) => s.category))];

  return (
    <>
      <Navbar
        onLogout={handleLogout}
        role={user?.role}
        showHistoryButton
        onHistoryClick={() => setShowHistory(!showHistory)}
      />

      <div style={{ padding: "20px" }}>
        <h2 style={{ textAlign: "center", color: "#0d6efd", marginBottom: "30px" }}>
          Available Services
        </h2>

        {showHistory && (
          <div style={{ marginBottom: "30px", padding: "15px", border: "1px solid #ccc", borderRadius: "8px", backgroundColor: "#f8f9fa" }}>
            <h3>My Bookings (Mock Data)</h3>
            <p>No bookings yet</p>
          </div>
        )}

        {categories.map((category) => {
          const categoryServices = services.filter((s) => s.category === category);
          const isExpanded = expandedCategories[category] || false;

          return (
            <div key={category} style={{ marginBottom: "40px" }}>
              <h3 style={{ color: "#198754", marginBottom: "15px" }}>{category}</h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                  gap: "20px",
                }}
              >
                {(isExpanded ? categoryServices : categoryServices.slice(0, 2)).map((service, index) => {
                  const isLastVisible = index === (isExpanded ? categoryServices.length - 1 : 1);
                  return (
                    <div key={index} style={{ position: "relative" }}>
                      <ServiceCard service={service} onBook={handleBook} />
                      {isLastVisible && categoryServices.length > 2 && (
                        <button
                          onClick={() => toggleCategory(category)}
                          style={{
                            position: "absolute",
                            right: "-100px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            padding: "8px 14px",
                            backgroundColor: "#f0f0f0",
                            color: "#333",
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            cursor: "pointer",
                            fontWeight: "bold",
                            fontSize: "18px",
                            transition: "0.2s",
                          }}
                        >
                          {isExpanded ? "< less" : "> more"}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
