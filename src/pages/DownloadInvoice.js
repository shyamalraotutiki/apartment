import React from "react";
import "../css/personal-info-style.css";

export default function DownloadInvoice() {
  const invoices = [
    { id: "INV-2025-11", date: "2025-11-01", amount: "$95.50" },
    { id: "INV-2025-10", date: "2025-10-01", amount: "$120.00" },
  ];

  const handleDownload = (invoiceId) => {
    // simulate download by creating a blob
    const content = `Invoice ${invoiceId} - This is a sample invoice.`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${invoiceId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="personal-info-wrapper">
      <div className="personal-info-card">
        <div className="info-header">
          <h1>Download Invoice</h1>
          <p>Download your invoices</p>
        </div>

        <div style={{ padding: 24 }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {invoices.map((inv) => (
              <li key={inv.id} style={{ display: "flex", justifyContent: "space-between", padding: 12, borderBottom: "1px solid #f4f4f4" }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{inv.id}</div>
                  <div style={{ fontSize: 13, color: "#666" }}>{inv.date} • {inv.amount}</div>
                </div>
                <div>
                  <button className="btn btn-save" onClick={() => handleDownload(inv.id)}>Download</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
