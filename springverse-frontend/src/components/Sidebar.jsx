import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const navItems = [
    { path: "/dashboard", icon: "🏠", label: "Dashboard" },
    { path: "/courses", icon: "📚", label: "Courses" },
    { path: "/roadmap", icon: "🗺️", label: "Roadmap" },
    { path: "/leaderboard", icon: "🏆", label: "Leaderboard" },
    { path: "/create-course", icon: "➕", label: "Create Course" },
  ];

  return (
    <aside className="sidebar-enhanced">
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            <div className="active-indicator"></div>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="progress-card">
          <div className="progress-header">
            <span className="progress-emoji">🎯</span>
            <div className="progress-info">
              <strong>Weekly Goal</strong>
              <span>5/7 days</span>
            </div>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: "71%" }}></div>
          </div>
        </div>
      </div>
    </aside>
  );
}