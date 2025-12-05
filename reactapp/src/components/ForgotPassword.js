// src/components/ForgotPassword.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AuthForm.css';

// Simple forgot password flow using localStorage:
// - Collect email
// - If user exists, create a temporary reset token (store in localStorage)
// - Navigate to reset page with token in state (since no backend)
const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || {};

    if (!users[email]) {
      setMessage('No account found for that email.');
      return;
    }

    // Create a simple token and store mapping (for demo only)
    const token = Math.random().toString(36).slice(2);
    const resetMap = JSON.parse(localStorage.getItem('resetTokens')) || {};
    resetMap[token] = { email, createdAt: Date.now() };
    localStorage.setItem('resetTokens', JSON.stringify(resetMap));

    // Navigate to reset page carrying the token in state
    navigate('/reset-password', { state: { token } });
  };

  return (
    <div className="auth-pro">
      <div className="auth-card">
        <div className="auth-hero forgot-hero">
          <div className="auth-hero-content">
            <div className="brand">🔐 Password Vault</div>
            <h2>Forgot your password? 🔑</h2>
            <p>Don't worry! Enter your email and we'll help you reset it securely.</p>
            <div className="hero-features">
              <div className="hero-feature">✅ Quick Recovery</div>
              <div className="hero-feature">✅ Secure Process</div>
              <div className="hero-feature">✅ Easy Reset</div>
            </div>
          </div>
        </div>

        <div className="auth-form-side">
          <h1 className="title">Reset password 🔄</h1>
          <p className="subtitle">We'll generate a reset link for your account.</p>

          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">📧 Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button className="primary-btn" type="submit">📤 Send reset link</button>
          </form>

          {message && <p className="switch-text" style={{ color: '#ea580c' }}>{message}</p>}
          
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

export default ForgotPassword;