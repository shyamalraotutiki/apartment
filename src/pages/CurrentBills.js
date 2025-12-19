import React from "react";
import "../css/personal-info-style.css";

export default function CurrentBills() {
  const bills = [
    { id: "BILL-001", due: "2025-12-20", amount: "$120.00", status: "Unpaid" },
    { id: "BILL-002", due: "2025-11-15", amount: "$95.50", status: "Paid" },
  ];

  return (
    <div className="personal-info-wrapper">
      <div className="personal-info-card">
        <div className="info-header">
          <h1>Current Bills</h1>
          <p>Overview of your current and recent bills</p>
        </div>

        <div style={{ padding: 24 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #eaeaea" }}>
                <th>Bill ID</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((b) => (
                <tr key={b.id} style={{ borderBottom: "1px solid #f4f4f4" }}>
                  <td style={{ padding: 12 }}>{b.id}</td>
                  <td style={{ padding: 12 }}>{b.due}</td>
                  <td style={{ padding: 12 }}>{b.amount}</td>
                  <td style={{ padding: 12 }}>{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
