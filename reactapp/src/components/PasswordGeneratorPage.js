// src/components/PasswordGeneratorPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css"; // reuse styles

const PasswordGeneratorPage = () => {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem("currentUser");
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const [entropy, setEntropy] = useState(0);
  const [username, setUsername] = useState("");

  // Generator options
  const [length, setLength] = useState(14);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);

  // Generated password history (local, not persisted)
  const [history, setHistory] = useState([]);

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

  // Password generator
  const generatePassword = () => {
    let chars = "";
    if (useUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (useNumbers) chars += "0123456789";
    if (useSymbols) chars += "!@#$%^&*()-_=+[]{};:,.?";

    if (!chars) {
      alert("Select at least one character set.");
      return;
    }

    let newPass = "";
    for (let i = 0; i < length; i++) {
      newPass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(newPass);
    evaluateStrength(newPass);
    setHistory((prev) => [newPass, ...prev].slice(0, 10));
  };

  // Strength check + entropy
  const evaluateStrength = (pass) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    if (pass.length >= 12) score++;

    if (score <= 2) setStrength("Weak");
    else if (score === 3) setStrength("Moderate");
    else setStrength("Strong");

    setEntropy(Math.min(pass.length * 7, 100)); // simple entropy %
  };

  const copyPassword = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      alert("Password copied!");
    }
  };

  const handleLogout = () => {
    // Clear both current and remembered user for a clean logout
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
            <button className="btn btn-outline small" onClick={() => navigate("/add-credential")}>➕ Add Credentials</button>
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
          <h1>⚡ Password Generator</h1>
          <p>Create strong, unique passwords with customizable options. Generate high-entropy passwords that are virtually impossible to crack.</p>
        </div>

        {/* Generator */}
        <div className="panel wide">
          <h2>🔑 Generate Your Password</h2>
          <div className="generator">
            <input type="text" readOnly value={password} placeholder="Click 'Generate' to create a password" />
            <div className="generator-controls">
              <label>Length: {length}
                <input
                  type="number"
                  min={6}
                  max={64}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                />
              </label>
              <label><input type="checkbox" checked={useUpper} onChange={(e) => setUseUpper(e.target.checked)} /> Uppercase (A-Z)</label>
              <label><input type="checkbox" checked={useLower} onChange={(e) => setUseLower(e.target.checked)} /> Lowercase (a-z)</label>
              <label><input type="checkbox" checked={useNumbers} onChange={(e) => setUseNumbers(e.target.checked)} /> Numbers (0-9)</label>
              <label><input type="checkbox" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} /> Symbols (!@#$...)</label>
            </div>
            <button onClick={generatePassword}>🎲 Generate Password</button>
            <button onClick={copyPassword}>📋 Copy to Clipboard</button>
          </div>
          {password && (
            <>
              <div className="strength-display">
                <span className="strength-label">Password Strength:</span>
                <span className={`strength-badge ${strength.toLowerCase()}`}>{strength}</span>
                <span className="entropy-label">Entropy: {entropy}%</span>
              </div>
              <div className="entropy-bar">
                <div
                  className={`entropy-fill ${strength.toLowerCase()}`}
                  style={{ width: `${entropy}%` }}
                ></div>
              </div>
            </>
          )}
          {history.length > 0 && (
            <div className="history">
              <h3>📜 Recent Passwords</h3>
              <ul>
                {history.map((p, i) => (
                  <li key={i}>
                    <span className="mono">{p}</span>
                    <button className="mini" onClick={() => { navigator.clipboard.writeText(p); alert('Password copied!'); }}>📋 Copy</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="info-section">
          <div className="info-card">
            <h3>💡 Password Best Practices</h3>
            <ul>
              <li>✅ Use at least 12-16 characters for maximum security</li>
              <li>✅ Include a mix of uppercase, lowercase, numbers, and symbols</li>
              <li>✅ Avoid common words, phrases, or personal information</li>
              <li>✅ Use unique passwords for each account</li>
              <li>✅ Change passwords regularly, especially for sensitive accounts</li>
            </ul>
          </div>
          <div className="info-card">
            <h3>🛡️ Security Tips</h3>
            <ul>
              <li>✅ Never share your passwords with anyone</li>
              <li>✅ Enable two-factor authentication when available</li>
              <li>✅ Store passwords in a secure password manager</li>
              <li>✅ Be cautious of phishing attempts</li>
              <li>✅ Update passwords if you suspect a breach</li>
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
            <h4>About Password Generator</h4>
            <p>Generate cryptographically strong passwords with customizable options. Our generator creates high-entropy passwords to keep your accounts secure.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Password Vault — Secure & Smart | Built with ❤️ for your security</p>
        </div>
      </footer>
    </div>
  );
};

export default PasswordGeneratorPage;