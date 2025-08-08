import React, { useState } from "react";
import Login from "./login";
import Register from "./register";
import ExcelAnalytics from "./ExcelAnalytics";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [showLogin, setShowLogin] = useState(true);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div style={containerStyle}>
        <div style={{ marginBottom: "1rem" }}>
          <button onClick={() => setShowLogin(true)}>🔐 Login</button>
          <button onClick={() => setShowLogin(false)} style={{ marginLeft: "10px" }}>
            📝 Register
          </button>
        </div>
        {showLogin ? <Login onLogin={handleLogin} /> : <Register />}
      </div>
    );
  }

  return (
    <div>
      <header style={headerStyle}>
        <h2>📊 Excel Analytics Dashboard</h2>
        <button onClick={logout} style={logoutStyle}>🚪 Logout</button>
      </header>
      <ExcelAnalytics />
    </div>
  );
}

const containerStyle = {
  textAlign: "center",
  padding: "2rem",
};

const headerStyle = {
  background: "#282c34",
  color: "white",
  padding: "1rem",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const logoutStyle = {
  background: "#ff4d4d",
  color: "#fff",
  border: "none",
  padding: "0.5rem 1rem",
  borderRadius: "5px",
  cursor: "pointer"
};

export default App;
