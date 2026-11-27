
import { useState } from "react";
import { adminLogin } from "../services/adminApi";
import "./AdminLogin.css";

function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const admin = await adminLogin(email, password);
      onLoginSuccess(admin);
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">
      <div className="login-glow"></div>

      <div className="admin-login-card">
        <div className="login-brand">
          <div className="login-logo">G.</div>
          <span>GOWTHAMAN<span className="green-text">.</span></span>
        </div>

        <div className="login-heading">
          <span className="login-tag">ADMIN PORTAL</span>
          <h1>Welcome back<span className="green-text">.</span></h1>
          <p>Sign in to manage your portfolio.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="admin-email">Email address</label>
            <input
              id="admin-email"
              type="email"
              placeholder="Enter your admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="admin-password">Password</label>
            <div className="password-wrapper">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <button
            className="login-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in to Dashboard"}
            {!loading && <span>→</span>}
          </button>
        </form>

        <div className="login-footer">
          <span className="status-dot"></span>
          SECURE ADMIN ACCESS
        </div>
      </div>

      <p className="login-copyright">
        © {new Date().getFullYear()} Gowthaman. All rights reserved.
      </p>
    </main>
  );
}

export default AdminLogin;
