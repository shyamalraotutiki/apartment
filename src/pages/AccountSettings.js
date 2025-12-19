import React, { useState, useEffect } from "react";
import "../css/personal-info-style.css";

export default function AccountSettings() {
  const [settings, setSettings] = useState({ emailNotifications: true, smsNotifications: false, darkMode: false });
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("accountSettings")) || null;
    if (saved) setSettings(saved);
  }, []);

  const toggle = (key) => {
    setSettings((s) => ({ ...s, [key]: !s[key] }));
  };

  const handleSave = () => {
    localStorage.setItem("accountSettings", JSON.stringify(settings));
    setSuccess("Settings saved successfully");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="personal-info-wrapper">
      <div className="personal-info-card">
        <div className="info-header">
          <h1>Account Settings</h1>
          <p>Manage your account preferences</p>
        </div>

        <div className="personal-info-form" style={{ padding: 24 }}>
          {success && <div className="success-message">✓ {success}</div>}
          <div className="form-section">
            <div className="form-group" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <label style={{ fontWeight: 600 }}>Email Notifications</label>
                <div style={{ fontSize: 13, color: "#666" }}>Receive notifications by email</div>
              </div>
              <input type="checkbox" checked={settings.emailNotifications} onChange={() => toggle("emailNotifications")} />
            </div>

            <div className="form-group" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <label style={{ fontWeight: 600 }}>SMS Notifications</label>
                <div style={{ fontSize: 13, color: "#666" }}>Receive SMS alerts</div>
              </div>
              <input type="checkbox" checked={settings.smsNotifications} onChange={() => toggle("smsNotifications")} />
            </div>

            <div className="form-group" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <label style={{ fontWeight: 600 }}>Dark Mode</label>
                <div style={{ fontSize: 13, color: "#666" }}>Enable dark theme</div>
              </div>
              <input type="checkbox" checked={settings.darkMode} onChange={() => toggle("darkMode")} />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 16 }}>
            <button className="btn btn-save" onClick={handleSave}>Save Settings</button>
          </div>
        </div>
      </div>
    </div>
  );
}
