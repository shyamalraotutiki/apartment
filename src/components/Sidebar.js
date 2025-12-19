import React, { useState } from "react";
import "../css/sidebar-style.css";
import { Search,Bell,MessageSquareText,ChevronDown,  } from "lucide-react";

export default function Sidebar({ onNavigate, expanded, onToggle }) {
  const [localExpanded, setLocalExpanded] = useState(true);
  const [openMenu, setOpenMenu] = useState(null);

  const isControlled = typeof expanded !== "undefined";
  const expandedState = isControlled ? expanded : localExpanded;

  const toggleSidebar = () => {
    if (isControlled) {
      if (onToggle) onToggle();
    } else {
      setLocalExpanded((s) => !s);
    }
  };

  const toggleMenu = (menuName) => {
    setOpenMenu((prev) => (prev === menuName ? null : menuName));
  };

  const handleNavigation = (view) => {
    if (onNavigate && view) {
      onNavigate(view);
    }
  };

  const menuItems = [
       {
      name: "Bills Details",
      icon: "📋",
      view: null,
      submenu: [
        { label: "Current Bills", view: "current-bills" },
        { label: "Payment History", view: "payment-history" },
        { label: "Download Invoice", view: "download-invoice" },
      ],
    },
    {
      name: "Maintenance",
      icon: "🔧",
      view: null,
      submenu: [
        { label: "Scheduled Maintenance", view: "scheduled-maintenance" },
        { label: "Work Orders", view: "work-orders" },
        { label: "Service Requests", view: "service-requests" },
      ],
    },
    {
      name: "Profile Updates",
      icon: "👤",
      // parent should only expand/collapse; navigation happens on submenu click
      view: null,
      submenu: [
        { label: "Personal Info", view: "personal-info" },
        { label: "Change Password", view: "change-password" },
        { label: "Account Settings", view: "account-settings" },
      ],
    },
  ];

  return (
    <div className={`sidebar ${expandedState ? "expanded" : "collapsed"}`}>
      <div className="sidebar-header">
        <button className="toggle-btn" onClick={toggleSidebar}>
          {expandedState ? "✕" : "☰"}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <div key={item.name} className="menu-item">
            <button
              className={`menu-toggle ${openMenu === item.name ? "active" : ""}`}
              onClick={() => toggleMenu(item.name)}
            >
              <span className="menu-icon">{item.icon}</span>
              {expandedState && <span className="menu-name">{item.name}</span>}
              {expandedState && (
                <span className={`arrow ${openMenu === item.name ? "open" : ""}`}>
                  <ChevronDown size={16} />
                </span>
              )}
            </button>

            {expandedState && openMenu === item.name && (
              <div className="submenu">
                {item.submenu.map((subitem) => (
                  <button
                    key={subitem.label}
                    className="submenu-item"
                    onClick={() => handleNavigation(subitem.view)}
                  >
                    {subitem.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
}
