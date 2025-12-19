import React from "react";
import "../css/personal-info-style.css";

export default function WorkOrders() {
  const orders = [
    { id: "WO-100", date: "2025-11-30", issue: "Plumbing leak - Apt 203", status: "Open" },
    { id: "WO-099", date: "2025-10-05", issue: "Electrical flicker - Lobby", status: "Closed" },
  ];

  return (
    <div className="personal-info-wrapper">
      <div className="personal-info-card">
        <div className="info-header">
          <h1>Work Orders</h1>
          <p>Submitted work orders and their status</p>
        </div>

        <div style={{ padding: 24 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #eaeaea" }}>
                <th>Order ID</th>
                <th>Date</th>
                <th>Issue</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} style={{ borderBottom: "1px solid #f4f4f4" }}>
                  <td style={{ padding: 12 }}>{o.id}</td>
                  <td style={{ padding: 12 }}>{o.date}</td>
                  <td style={{ padding: 12 }}>{o.issue}</td>
                  <td style={{ padding: 12 }}>{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
