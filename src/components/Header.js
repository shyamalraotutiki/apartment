import React, { useState } from "react";
import "../css/header-style.css";
import { Search,Bell,MessageSquareText,ChevronDown,  } from "lucide-react";

export default function Header({ onNavigate, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "User Name",
    email: "user@example.com",
  };

  const handleNavigation = (view) => {
    if (onNavigate) {
      onNavigate(view);
    }
  };

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h2 className="header-title">Dashboard</h2>
      </div>

      <div className="header-right">
        <div className="search-bar">
          <input type="text" placeholder="Search..." className="search-input" />
          <span className="search-icon"><Search/></span>
        </div>

        <div className="header-icons">
          <button className="icon-btn notification-btn" title="Notifications">
            <span className="notification-icon"><Bell/></span>
            <span className="notification-badge">3</span>
          </button>

          <button className="icon-btn message-btn" title="Messages">
            <span className="message-icon"><MessageSquareText /></span>
            <span className="message-badge">2</span>
          </button>
        </div>

        <div
          className="profile-container"
          onMouseEnter={() => setProfileOpen(true)}
          onMouseLeave={() => setProfileOpen(false)}
        >
          <div className="profile-btn">
            <div className="profile-avatar">👤</div>
            <div className="profile-info">
              <div className="profile-name">{user.name}</div>
              <div className="profile-status">Online</div>
            </div>
            <span className={`dropdown-arrow ${profileOpen ? "open" : ""}`}>
              <ChevronDown />
            </span>
          </div>

          {profileOpen && (
            <div className="profile-dropdown">
              <div className="dropdown-header">
                <div className="dropdown-avatar">👤</div>
                <div className="dropdown-user-info">
                  <div className="dropdown-name">{user.name}</div>
                  <div className="dropdown-email">{user.email}</div>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              <div className="dropdown-menu">
                <button
                  className="dropdown-item"
                  onClick={() => {
                    handleNavigation("personal-info");
                    setProfileOpen(false);
                  }}
                >
                  <span className="dropdown-icon">⚙️</span>
                  <span>Personal Info</span>
                </button>
                <button className="dropdown-item">
                  <span className="dropdown-icon">👤</span>
                  <span>Profile</span>
                </button>
                <button className="dropdown-item">
                  <span className="dropdown-icon">🔒</span>
                  <span>Change Password</span>
                </button>
                <button className="dropdown-item">
                  <span className="dropdown-icon">🌙</span>
                  <span>Dark Mode</span>
                </button>
              </div>

              <div className="dropdown-divider"></div>

              <button className="dropdown-item logout-item">
                <span className="dropdown-icon">🚪</span>
                <span onClick={() => { if (onLogout) onLogout(); }} style={{ cursor: 'pointer' }}>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
