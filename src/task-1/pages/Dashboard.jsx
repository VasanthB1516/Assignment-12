import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LogoutIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const ShieldIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

function truncateToken(token) {
  if (!token) return "—";
  if (token.length <= 24) return token;
  return token.slice(0, 12) + "…" + token.slice(-8);
}

export default function Dashboard() {
  const { logout, token } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard-wrapper">
      {/* Navbar */}
      <nav className="dash-nav">
        <div className="brand">
          <div className="brand-icon">⚡</div>
          <span className="brand-name">Vaultify</span>
        </div>
        <button className="btn-logout" onClick={handleLogout}>
          <LogoutIcon />
          Logout
        </button>
      </nav>
      <main className="dash-content">
        <div className="welcome-card">
          <div className="welcome-avatar">👤</div>

          <h1 className="welcome-title">Welcome, User!</h1>
          <p className="welcome-subtitle">
            You're securely authenticated and inside the protected dashboard.
            Your session token is stored safely in localStorage.
          </p>

          <br />

          <button className="btn-logout" onClick={handleLogout}>
            <LogoutIcon />
            Sign out of account
          </button>
        </div>
      </main>
    </div>
  );
}
