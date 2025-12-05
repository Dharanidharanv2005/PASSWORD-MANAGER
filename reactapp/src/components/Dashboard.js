// src/components/Dashboard.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem("currentUser");
  const [credentials, setCredentials] = useState([]);
  const [username, setUsername] = useState("");

  useEffect(() => {
    if (!currentUser) navigate("/");
    else {
      const saved =
        JSON.parse(localStorage.getItem(`credentials-${currentUser}`)) || [];
      setCredentials(saved);
      
      // Get username
      const users = JSON.parse(localStorage.getItem("users")) || {};
      const usernames = JSON.parse(localStorage.getItem("usernames")) || {};
      if (users[currentUser] && users[currentUser].username) {
        setUsername(users[currentUser].username);
      } else if (usernames[currentUser]) {
        setUsername(usernames[currentUser]);
      } else {
        setUsername(currentUser.split('@')[0]); // Fallback to email prefix
      }
    }
  }, [currentUser, navigate]);



  const handleLogout = () => {
    // Clear both current and remembered user for a clean logout
    localStorage.removeItem("currentUser");
    localStorage.removeItem("rememberedUser");
    navigate("/", { replace: true });
  };

  const handleExport = () => {
    const dataToExport = {
      user: currentUser,
      credentials: credentials,
      exportedAt: new Date().toISOString()
    };
    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = `password-vault-${currentUser}-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target.result);
          if (importedData.credentials && Array.isArray(importedData.credentials)) {
            const mergedCredentials = [...credentials, ...importedData.credentials];
            setCredentials(mergedCredentials);
            localStorage.setItem(`credentials-${currentUser}`, JSON.stringify(mergedCredentials));
            alert(`Successfully imported ${importedData.credentials.length} credentials!`);
          } else {
            alert("Invalid file format. Please select a valid export file.");
          }
        } catch (error) {
          alert("Error reading file. Please ensure it's a valid JSON export file.");
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand-mini">🔐</div>
          <div className="brand-title">Password Vault</div>
          <div className="grow" />
          <div className="navbar-actions">
            <button className="btn btn-outline small" onClick={() => navigate("/password-generator")}>🔑 Password Generator</button>
            <button className="btn btn-outline small" onClick={() => navigate("/add-credential")}>➕ Add Credentials</button>
            <button className="btn btn-outline small" onClick={() => navigate("/view-credentials")}>👁️ View Credentials</button>
            <button className="btn btn-outline small" onClick={handleExport}>📤 Export</button>
            <label className="btn btn-outline small" style={{cursor: 'pointer'}}>
              📥 Import
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                style={{display: 'none'}}
              />
            </label>
          </div>
          <span className="user">👤 {username || currentUser}</span>
          <button className="btn btn-danger small" onClick={handleLogout}>🚪 Logout</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h1>Welcome to Your Password Vault, <span className="user-highlight">{username || currentUser}</span>! 👋</h1>
          <p className="welcome-subtitle">Manage your passwords securely and efficiently. Your digital security starts here.</p>
        </div>

        {/* Feature Cards */}
        <div className="feature-cards-container">
          <div className="feature-card" onClick={() => navigate("/view-credentials")}>
            <div className="feature-icon">🔒</div>
            <div className="feature-content">
              <h3>Password Manager</h3>
              <p>Securely store and manage all your passwords in one encrypted vault. Access your credentials anytime with advanced search, filtering, and organization features. Keep track of password strength and get security recommendations.</p>
              <div className="feature-badge">Click to manage →</div>
            </div>
          </div>
          <div className="feature-card" onClick={() => navigate("/password-generator")}>
            <div className="feature-icon">⚡</div>
            <div className="feature-content">
              <h3>Password Generator</h3>
              <p>Create strong, unique passwords with our advanced generator. Customize length, character types, and complexity. Generate high-entropy passwords that are virtually impossible to crack. View password history and strength analysis.</p>
              <div className="feature-badge">Click to generate →</div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <h2 className="section-title">📊 Your Security Overview</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-icon">📝</div>
              <h3>Total Credentials</h3>
              <p className="stat-number">{credentials.length}</p>
              <span className="stat-label">Stored Passwords</span>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="info-section">
          <div className="info-card">
            <h3>🔐 Why Use a Password Manager?</h3>
            <ul>
              <li>✅ Store unlimited passwords securely</li>
              <li>✅ Never forget a password again</li>
              <li>✅ Use unique passwords for every account</li>
              <li>✅ Protect against data breaches</li>
              <li>✅ Easy access across all your devices</li>
            </ul>
          </div>
          <div className="info-card">
            <h3>⚡ Password Generator Benefits</h3>
            <ul>
              <li>✅ Create unbreakable passwords instantly</li>
              <li>✅ Customize length and complexity</li>
              <li>✅ Real-time strength analysis</li>
              <li>✅ Copy passwords with one click</li>
              <li>✅ View generation history</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>🔐 Password Vault</h4>
            <p>Your trusted password management solution. Secure, simple, and smart.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <div className="footer-links">
              <span onClick={() => navigate("/dashboard")}>Dashboard</span>
              <span onClick={() => navigate("/view-credentials")}>View Passwords</span>
              <span onClick={() => navigate("/password-generator")}>Generator</span>
              <span onClick={() => navigate("/add-credential")}>Add New</span>
            </div>
          </div>
          <div className="footer-section">
            <h4>Security Tips</h4>
            <p>Always use unique passwords for each account. Enable two-factor authentication when available.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Password Vault — Secure & Smart | Built with ❤️ for your security</p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
