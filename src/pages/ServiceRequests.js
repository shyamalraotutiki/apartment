import React from "react";
import "../css/personal-info-style.css";

export default function ServiceRequests() {
  const requests = [
    { id: "SR-210", date: "2025-11-20", subject: "Noise complaint - Apt 305", status: "Under Review" },
    { id: "SR-208", date: "2025-09-12", subject: "Broken window - Common area", status: "Resolved" },
  ];

  return (
    <div className="personal-info-wrapper">
      <div className="personal-info-card">
        <div className="info-header">
          <h1>Service Requests</h1>
          <p>Requests submitted to building management</p>
        </div>

        <div style={{ padding: 24 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #eaeaea" }}>
                <th>Request ID</th>
                <th>Date</th>
                <th>Subject</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id} style={{ borderBottom: "1px solid #f4f4f4" }}>
                  <td style={{ padding: 12 }}>{r.id}</td>
                  <td style={{ padding: 12 }}>{r.date}</td>
                  <td style={{ padding: 12 }}>{r.subject}</td>
                  <td style={{ padding: 12 }}>{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
