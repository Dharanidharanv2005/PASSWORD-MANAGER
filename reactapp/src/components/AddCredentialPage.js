// src/components/AddCredentialPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CredentialForm from "./CredentialForm";
import "./Dashboard.css"; // reuse styles

const AddCredentialPage = () => {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem("currentUser");
  const [credentials, setCredentials] = useState(
    JSON.parse(localStorage.getItem(`credentials-${currentUser}`)) || []
  );
  const [username, setUsername] = useState("");

  // Get username on mount
  React.useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || {};
    const usernames = JSON.parse(localStorage.getItem("usernames")) || {};
    if (users[currentUser] && users[currentUser].username) {
      setUsername(users[currentUser].username);
    } else if (usernames[currentUser]) {
      setUsername(usernames[currentUser]);
    } else {
      setUsername(currentUser?.split('@')[0] || ""); // Fallback to email prefix
    }
  }, [currentUser]);

  const handleAdd = (newCred) => {
    const updated = [...credentials, newCred];
    setCredentials(updated);
    localStorage.setItem(`credentials-${currentUser}`, JSON.stringify(updated));
    alert("Credential added!");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("rememberedUser");
    navigate("/", { replace: true });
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
            <button className="btn btn-outline small" onClick={() => navigate("/dashboard")}>🏠 Dashboard</button>
            <button className="btn btn-outline small" onClick={() => navigate("/password-generator")}>🔑 Password Generator</button>
            <button className="btn btn-outline small" onClick={() => navigate("/view-credentials")}>👁️ View Credentials</button>
          </div>
          <span className="user">👤 {username || currentUser}</span>
          <button className="btn btn-danger small" onClick={handleLogout}>🚪 Logout</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Page Header */}
        <div className="page-header">
          <h1>➕ Add New Credential</h1>
          <p>Securely store a new password in your vault. All credentials are encrypted and stored locally on your device.</p>
        </div>

        <div className="panel">
          <h2>📝 Credential Details</h2>
          <CredentialForm onAdd={handleAdd} />
        </div>

        {/* Info Section */}
        <div className="info-section">
          <div className="info-card">
            <h3>🔒 Security Guidelines</h3>
            <ul>
              <li>✅ Use unique passwords for each account</li>
              <li>✅ Create strong passwords with 12+ characters</li>
              <li>✅ Include uppercase, lowercase, numbers, and symbols</li>
              <li>✅ Avoid using personal information</li>
              <li>✅ Update passwords regularly</li>
            </ul>
          </div>
          <div className="info-card">
            <h3>💡 Tips for Managing Credentials</h3>
            <ul>
              <li>✅ Add descriptive names for easy identification</li>
              <li>✅ Include website URLs for quick access</li>
              <li>✅ Use the password generator for strong passwords</li>
              <li>✅ Keep your vault organized and up-to-date</li>
              <li>✅ Export your vault regularly as a backup</li>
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
            <h4>About Credential Storage</h4>
            <p>Your credentials are stored securely in your browser's local storage. Always use strong, unique passwords for maximum security.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Password Vault — Secure & Smart | Built with ❤️ for your security</p>
        </div>
      </footer>
    </div>
  );
};

export default AddCredentialPage;