import React from "react";
import "../css/personal-info-style.css";

export default function PaymentHistory() {
  const payments = [
    { id: "PAY-100", date: "2025-11-16", amount: "$95.50", method: "Card" },
    { id: "PAY-089", date: "2025-10-10", amount: "$120.00", method: "Bank Transfer" },
  ];

  return (
    <div className="personal-info-wrapper">
      <div className="personal-info-card">
        <div className="info-header">
          <h1>Payment History</h1>
          <p>Your past payments</p>
        </div>

        <div style={{ padding: 24 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #eaeaea" }}>
                <th>Payment ID</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Method</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid #f4f4f4" }}>
                  <td style={{ padding: 12 }}>{p.id}</td>
                  <td style={{ padding: 12 }}>{p.date}</td>
                  <td style={{ padding: 12 }}>{p.amount}</td>
                  <td style={{ padding: 12 }}>{p.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
