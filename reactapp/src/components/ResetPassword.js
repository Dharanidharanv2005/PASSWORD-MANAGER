// src/components/ResetPassword.js
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './AuthForm.css';

// Reset flow (demo):
// - Token is passed via navigation state from ForgotPassword
// - Validate token against localStorage map
// - Allow user to set a new password and update users map
const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = location?.state?.token;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const resetMap = JSON.parse(localStorage.getItem('resetTokens')) || {};
    const entry = token ? resetMap[token] : null;

    if (!entry) {
      setError('Invalid or expired reset link.');
      return;
    }

    // Optional: expire after 15 minutes
    if (Date.now() - entry.createdAt > 15 * 60 * 1000) {
      setError('Reset link has expired. Please request a new one.');
      return;
    }

    setEmail(entry.email);
  }, [token]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || {};
    if (!email || !users[email]) {
      setError('Account not found.');
      return;
    }

    users[email] = password;
    localStorage.setItem('users', JSON.stringify(users));

    // Remove token after use
    const resetMap = JSON.parse(localStorage.getItem('resetTokens')) || {};
    if (token && resetMap[token]) {
      delete resetMap[token];
      localStorage.setItem('resetTokens', JSON.stringify(resetMap));
    }

    alert('Password updated. You can now sign in.');
    navigate('/');
  };

  return (
    <div className="auth-pro">
      <div className="auth-card">
        <div className="auth-hero reset-hero">
          <div className="auth-hero-content">
            <div className="brand">🔐 Password Vault</div>
            <h2>Set a new password 🔒</h2>
            <p>Use a strong password you don't use elsewhere. Make it unique and secure!</p>
            <div className="hero-features">
              <div className="hero-feature">✅ Strong Password</div>
              <div className="hero-feature">✅ Secure Reset</div>
              <div className="hero-feature">✅ Instant Access</div>
            </div>
          </div>
        </div>

        <div className="auth-form-side">
          <h1 className="title">Create new password 🔑</h1>
          <p className="subtitle">Reset for: <strong>{email || 'Unknown'}</strong></p>

          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="password">🔒 New password</label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="confirm">🔐 Confirm password</label>
              <input
                id="confirm"
                type="password"
                placeholder="••••••••"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>

            {error && <p className="switch-text" style={{ color: '#dc2626' }}>{error}</p>}

            <button className="primary-btn" type="submit">✅ Update password</button>
          </form>
          
          <p className="switch-text">
            Remember your password?{" "}
            <button
              type="button"
              className="link-btn"
              onClick={() => navigate('/')}
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;