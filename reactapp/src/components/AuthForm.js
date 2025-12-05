// src/components/AuthForm.js
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./AuthForm.css";

const evaluateStrength = (pwd) => {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
  if (/\d/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong"];
  const clamped = Math.min(score + (pwd ? 1 : 0), 4); // 0-4 range
  return { score: clamped, label: labels[clamped] };
};

const AuthForm = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({ email: "", username: "", password: "", confirm: "" });

  const strength = useMemo(() => evaluateStrength(password), [password]);

  useEffect(() => {
    // Auto-login if user opted to be remembered
    const remembered = localStorage.getItem("rememberedUser");
    const users = JSON.parse(localStorage.getItem("users")) || {};
    if (remembered && users[remembered]) {
      localStorage.setItem("currentUser", remembered);
      navigate("/dashboard");
    }
  }, [navigate]);

  const validateSignup = () => {
    const next = { email: "", username: "", password: "", confirm: "" };
    let ok = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email.";
      ok = false;
    }

    if (!username || username.trim().length < 3) {
      next.username = "Username must be at least 3 characters.";
      ok = false;
    }

    if (password.length < 8) {
      next.password = "Password must be at least 8 characters.";
      ok = false;
    } else {
      if (!(/[a-z]/.test(password) && /[A-Z]/.test(password))) {
        next.password = "Use both uppercase and lowercase letters.";
        ok = false;
      }
      if (!/\d/.test(password)) {
        next.password = next.password ? next.password + " Add a number." : "Add a number.";
        ok = false;
      }
      if (!/[^A-Za-z0-9]/.test(password)) {
        next.password = next.password ? next.password + " Add a symbol." : "Add a symbol.";
        ok = false;
      }
    }

    if (password !== confirm) {
      next.confirm = "Passwords do not match.";
      ok = false;
    }

    setErrors(next);
    return ok;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({ email: "", username: "", password: "", confirm: "" });

    const users = JSON.parse(localStorage.getItem("users")) || {};
    const usernames = JSON.parse(localStorage.getItem("usernames")) || {};

    if (isLogin) {
      if (users[email] && users[email].password === password) {
        localStorage.setItem("currentUser", email);
        if (rememberMe) {
          localStorage.setItem("rememberedUser", email);
        } else {
          localStorage.removeItem("rememberedUser");
        }
        navigate("/dashboard");
      } else {
        setErrors((prev) => ({ ...prev, password: "Invalid email or password" }));
      }
    } else {
      if (!validateSignup()) return;

      if (users[email]) {
        setErrors((prev) => ({ ...prev, email: "User already exists" }));
        return;
      }

      users[email] = { password, username };
      usernames[email] = username;
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("usernames", JSON.stringify(usernames));
      alert("Account created. Please log in.");
      setIsLogin(true);
      setPassword("");
      setConfirm("");
      setUsername("");
    }
  };

  return (
    <div className="auth-pro">
      <div className="auth-card">
        {/* Left hero/visual panel */}
        <div className="auth-hero auth-hero-security">
          <div className="auth-hero-content">
            <div className="brand">🔐 Password Vault</div>
            <h2>Safeguard your credentials with confidence.</h2>
            <p>Simple sign in. Strong protection. Seamless access to your secure password vault.</p>
            <div className="hero-features">
              <div className="hero-feature">✅ Secure Storage</div>
              <div className="hero-feature">✅ Password Generator</div>
              <div className="hero-feature">✅ Easy Management</div>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="auth-form-side">
          <h1 className="title">{isLogin ? "Welcome back! 👋" : "Create your account 🚀"}</h1>
          <p className="subtitle">
            {isLogin ? "Please sign in to access your password vault" : "Join us and start securing your credentials today"}
          </p>

          <form onSubmit={handleSubmit} className="form">
            {!isLogin && (
              <div className="field">
                <label htmlFor="username">👤 Username</label>
                <input
                  id="username"
                  type="text"
                  placeholder="Your display name"
                  value={username}
                  required
                  onChange={(e) => setUsername(e.target.value)}
                />
                {errors.username && <p className="error-text">{errors.username}</p>}
              </div>
            )}

            <div className="field">
              <label htmlFor="email">📧 Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            <div className="field">
              <label htmlFor="password">🔒 Password</label>
              <div className="password-wrap">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  required
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "👁️ Hide" : "👁️ Show"}
                </button>
              </div>
              {!isLogin && (
                <div className="strength-meter" aria-live="polite">
                  <div className={`meter-bar seg1 ${strength.score > 0 ? "filled" : ""}`} />
                  <div className={`meter-bar seg2 ${strength.score > 1 ? "filled" : ""}`} />
                  <div className={`meter-bar seg3 ${strength.score > 2 ? "filled" : ""}`} />
                  <div className={`meter-bar seg4 ${strength.score > 3 ? "filled" : ""}`} />
                  <span className="meter-label">{strength.label}</span>
                </div>
              )}
              {errors.password && <p className="error-text">{errors.password}</p>}
            </div>

            {!isLogin && (
              <div className="field">
                <label htmlFor="confirm">🔐 Confirm password</label>
                <input
                  id="confirm"
                  type="password"
                  placeholder="Re-enter your password"
                  value={confirm}
                  required
                  onChange={(e) => setConfirm(e.target.value)}
                />
                {errors.confirm && <p className="error-text">{errors.confirm}</p>}
              </div>
            )}

            <div className="row between">
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <Link className="link" to="/forgot-password">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="primary-btn">
              {isLogin ? "🔓 Sign in" : "🚀 Create account"}
            </button>
          </form>

          <p className="switch-text">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              className="link-btn"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;