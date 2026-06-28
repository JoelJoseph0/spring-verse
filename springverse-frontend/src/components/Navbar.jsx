import { useUser } from "../features/auth/context/UserContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const isLearningPage = location.pathname.startsWith("/learn/");

  return (
    <nav className="navbar-enhanced">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-brand" onClick={() => navigate("/dashboard")}>
          <div className="brand-icon">
            <span>🌿</span>
            <div className="brand-glow"></div>
          </div>
          <span className="brand-text">SpringVerse</span>
        </div>

        {/* Center Stats (only show if not on learning page) */}
        {user && !isLearningPage && (
          <div className="navbar-stats">
            <div className="stat-chip level">
              <span className="stat-icon">🏆</span>
              <span className="stat-text">Level {user.currentLevel}</span>
            </div>
            <div className="stat-chip xp">
              <span className="stat-icon">⚡</span>
              <span className="stat-text">{user.totalXp.toLocaleString()} XP</span>
            </div>
            {user.streakDays > 0 && (
              <div className="stat-chip streak">
                <span className="stat-icon">🔥</span>
                <span className="stat-text">{user.streakDays} day streak</span>
              </div>
            )}
          </div>
        )}

        {/* Right Side */}
        <div className="navbar-actions">
          {user && (
            <>
              <button className="notification-btn">
                <span>🔔</span>
                <span className="notification-badge">3</span>
              </button>

              <div className="user-menu-wrapper">
                <button 
                  className="user-avatar-btn"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  <div className="avatar-image">
                    {user.displayName?.charAt(0) || "U"}
                  </div>
                  <div className="avatar-info">
                    <span className="avatar-name">{user.displayName || user.username}</span>
                    <span className="avatar-level">Level {user.currentLevel}</span>
                  </div>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {showUserMenu && (
                  <div className="user-dropdown">
                    <div className="dropdown-header">
                      <div className="dropdown-avatar">
                        {user.displayName?.charAt(0) || "U"}
                      </div>
                      <div className="dropdown-info">
                        <strong>{user.displayName || user.username}</strong>
                        <span>{user.email || "learner@springverse.com"}</span>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item" onClick={() => {
                      navigate("/dashboard");
                      setShowUserMenu(false);
                    }}>
                      <span>🏠</span>
                      <span>Dashboard</span>
                    </button>
                    <button className="dropdown-item" onClick={() => {
                      navigate("/profile");
                      setShowUserMenu(false);
                    }}>
                      <span>👤</span>
                      <span>Profile</span>
                    </button>
                    <button className="dropdown-item" onClick={() => {
                      navigate("/leaderboard");
                      setShowUserMenu(false);
                    }}>
                      <span>🏆</span>
                      <span>Leaderboard</span>
                    </button>
                    <div className="dropdown-divider"></div>
                    <button
                      className="dropdown-item logout"
                      onClick={() => {
                        logout();
                        navigate("/login");
                        setShowUserMenu(false);
                      }}
                    >
                      <span>🚪</span>
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}