import React from "react";
import "../css/personal-info-style.css";

export default function ScheduledMaintenance() {
  const items = [
    { id: "SM-001", date: "2025-12-20", desc: "Generator inspection", status: "Scheduled" },
    { id: "SM-002", date: "2026-01-10", desc: "Lift safety check", status: "Pending" },
  ];

  return (
    <div className="personal-info-wrapper">
      <div className="personal-info-card">
        <div className="info-header">
          <h1>Scheduled Maintenance</h1>
          <p>Upcoming maintenance tasks for your building</p>
        </div>

        <div style={{ padding: 24 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #eaeaea" }}>
                <th>ID</th>
                <th>Date</th>
                <th>Description</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id} style={{ borderBottom: "1px solid #f4f4f4" }}>
                  <td style={{ padding: 12 }}>{it.id}</td>
                  <td style={{ padding: 12 }}>{it.date}</td>
                  <td style={{ padding: 12 }}>{it.desc}</td>
                  <td style={{ padding: 12 }}>{it.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
