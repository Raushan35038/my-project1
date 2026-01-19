import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import ClientDashboard from "./pages/ClientDashboard";
import ProviderDashboard from "./pages/ProviderDashboard";

function App() {
  const [user, setUser] = useState(null);

  // Restore login on refresh
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* LOGIN */}
        <Route
          path="/"
          element={<Login setUser={setUser} />}
        />

        {/* CLIENT DASHBOARD */}
        <Route
          path="/client"
          element={
            user?.role === "client"
              ? <ClientDashboard user={user} setUser={setUser} />
              : <Navigate to="/" />
          }
        />

        {/* PROVIDER DASHBOARD */}
        <Route
          path="/provider"
          element={
            user?.role === "provider"
              ? <ProviderDashboard user={user} setUser={setUser} />
              : <Navigate to="/" />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
