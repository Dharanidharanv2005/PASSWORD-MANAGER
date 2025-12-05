// src/components/ViewCredentialPage.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CredentialList from "./CredentialList";
import CredentialForm from "./CredentialForm";
import "./Dashboard.css"; // reuse styles

const ViewCredentialPage = () => {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem("currentUser");
  const [credentials, setCredentials] = useState([]);
  const [editingCred, setEditingCred] = useState(null);
  const [username, setUsername] = useState("");

  useEffect(() => {
    if (!currentUser) navigate("/");
    else {
      const saved = JSON.parse(localStorage.getItem(`credentials-${currentUser}`)) || [];
      setCredentials(saved);
      
      // Get username
      const users = JSON.parse(localStorage.getItem("users")) || {};
      const usernames = JSON.parse(localStorage.getItem("usernames")) || {};
      if (users[currentUser] && users[currentUser].username) {
        setUsername(users[currentUser].username);
      } else if (usernames[currentUser]) {
        setUsername(usernames[currentUser]);
      } else {
        setUsername(currentUser?.split('@')[0] || ""); // Fallback to email prefix
      }
    }
  }, [currentUser, navigate]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this credential?")) {
      const updated = credentials.filter(c => c.id !== id);
      setCredentials(updated);
      localStorage.setItem(`credentials-${currentUser}`, JSON.stringify(updated));
    }
  };

  const handleEdit = (id, cred) => {
    setEditingCred(cred);
  };

  const handleUpdate = (id, updatedCred) => {
    const updated = credentials.map(c => c.id === id ? updatedCred : c);
    setCredentials(updated);
    localStorage.setItem(`credentials-${currentUser}`, JSON.stringify(updated));
    setEditingCred(null);
    alert("Credential updated!");
  };

  const handleCancelEdit = () => {
    setEditingCred(null);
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
            <button className="btn btn-outline small" onClick={() => navigate("/add-credential")}>➕ Add Credentials</button>
          </div>
          <span className="user">👤 {username || currentUser}</span>
          <button className="btn btn-danger small" onClick={handleLogout}>🚪 Logout</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {editingCred ? (
          <>
            {/* Page Header */}
            <div className="page-header">
              <h1>✏️ Edit Credential</h1>
              <p>Update your credential information. Changes will be saved securely in your vault.</p>
            </div>
            
            <div className="panel">
              <h2>📝 Update Credential Details</h2>
              <CredentialForm
                isEdit={true}
                initialValues={editingCred}
                onUpdate={handleUpdate}
              />
              <button className="btn" onClick={handleCancelEdit}>❌ Cancel</button>
            </div>
          </>
        ) : (
          <>
            {/* Page Header */}
            <div className="page-header">
              <h1>👁️ Your Credentials</h1>
              <p>View, search, and manage all your stored passwords. You have {credentials.length} credential{credentials.length !== 1 ? 's' : ''} in your vault.</p>
            </div>
            
            <div className="panel wide">
              <h2>🔐 Stored Passwords</h2>
              <CredentialList
                credentials={credentials}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </div>

            {/* Info Section */}
            <div className="info-section">
              <div className="info-card">
                <h3>🛡️ Password Security Tips</h3>
                <ul>
                  <li>✅ Review your passwords regularly for weak ones</li>
                  <li>✅ Update passwords that are marked as weak</li>
                  <li>✅ Never reuse passwords across different accounts</li>
                  <li>✅ Enable two-factor authentication when available</li>
                  <li>✅ Be alert for suspicious login attempts</li>
                </ul>
              </div>
              <div className="info-card">
                <h3>📊 Vault Management</h3>
                <ul>
                  <li>✅ Use search to quickly find credentials</li>
                  <li>✅ Sort by name, date, or strength</li>
                  <li>✅ Export your vault for backup purposes</li>
                  <li>✅ Delete old or unused credentials</li>
                  <li>✅ Keep your vault organized and clean</li>
                </ul>
              </div>
            </div>
          </>
        )}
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
            <h4>About Password Management</h4>
            <p>Manage all your passwords in one secure location. Search, edit, and organize your credentials with ease.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Password Vault — Secure & Smart | Built with ❤️ for your security</p>
        </div>
      </footer>
    </div>
  );
};

export default ViewCredentialPage;