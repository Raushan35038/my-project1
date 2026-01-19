import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import ClientDashboard from "./pages/ClientDashboard";
import ProviderDashboard from "./pages/ProviderDashboard";
import ListService from "./pages/ListService"; // Import new page
import Wallet from "./pages/Wallet";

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

        {/* LIST SERVICE PAGE */}
        <Route
          path="/list-service"
          element={
            user?.role === "provider"
              ? <ListService user={user} />
              : <Navigate to="/" />
          }
        />
        {/* WALLET PAGE */}
        <Route
          path="/wallet"
          element={
          user?.role === "provider"
          ? <Wallet />
          : <Navigate to="/" />
  }
/>

      </Routes>
    </Router>
  );
}

export default App;
