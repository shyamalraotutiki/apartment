import React, { useState } from "react";
import "../css/personal-info-style.css";

export default function ChangePassword() {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    const e = {};
    if (!form.currentPassword) e.currentPassword = "Current password is required";
    if (!form.newPassword) e.newPassword = "New password is required";
    else if (form.newPassword.length < 8) e.newPassword = "Password must be at least 8 characters";
    if (form.newPassword !== form.confirmPassword) e.confirmPassword = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // For demo: store a simple flag (DO NOT store real passwords like this in production)
    try {
      const cred = { passwordSavedAt: new Date().toISOString() };
      localStorage.setItem("userCredentials", JSON.stringify(cred));
      setSuccess("Password changed successfully");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setErrors({ submit: "Failed to change password" });
    }
  };

  return (
    <div className="personal-info-wrapper">
      <div className="personal-info-card">
        <div className="info-header">
          <h1>Change Password</h1>
          <p>Update your account password</p>
        </div>

        <div className="personal-info-form" style={{ padding: 24 }}>
          {success && <div className="success-message">✓ {success}</div>}
          {errors.submit && <div className="error-alert">{errors.submit}</div>}
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Current Password *</label>
              <input type="password" name="currentPassword" value={form.currentPassword} onChange={handleChange} className={errors.currentPassword ? "error" : ""} />
              {errors.currentPassword && <div className="error-message">{errors.currentPassword}</div>}
            </div>

            <div className="form-group">
              <label>New Password *</label>
              <input type="password" name="newPassword" value={form.newPassword} onChange={handleChange} className={errors.newPassword ? "error" : ""} />
              {errors.newPassword && <div className="error-message">{errors.newPassword}</div>}
            </div>

            <div className="form-group">
              <label>Confirm New Password *</label>
              <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className={errors.confirmPassword ? "error" : ""} />
              {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 16 }}>
              <button type="submit" className="btn btn-save">Change Password</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
