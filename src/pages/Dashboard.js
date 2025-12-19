import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import PersonalInfo from "./PersonalInfo";
import CurrentBills from "./CurrentBills";
import PaymentHistory from "./PaymentHistory";
import DownloadInvoice from "./DownloadInvoice";
import ScheduledMaintenance from "./ScheduledMaintenance";
import WorkOrders from "./WorkOrders";
import ServiceRequests from "./ServiceRequests";
import ChangePassword from "./ChangePassword";
import AccountSettings from "./AccountSettings";

export default function Dashboard() {
  const navigate = useNavigate();
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [currentView, setCurrentView] = useState("home");

  function handleLogout() {
    // Clear any saved login data and profile/settings
    localStorage.removeItem("user");
    localStorage.removeItem("userProfile");
    localStorage.removeItem("accountSettings");
    localStorage.removeItem("userCredentials");

    // Redirect to login page
    navigate("/login");
  }

  const navigateTo = (view) => {
    setCurrentView(view);
  };

  return (
    <div className="dashboard-wrapper">
      <Sidebar
        expanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded((s) => !s)}
        onNavigate={navigateTo}
      />
      <div className={`main-content ${!sidebarExpanded ? "sidebar-collapsed" : ""}`}>
        <Header onNavigate={navigateTo} onLogout={handleLogout} />
        <div className="dashboard-content">
          {currentView === "home" ? (
            <div className="container-fluid p-4">
              <p className="welcome-text">Welcome! You are successfully logged in.</p>
            </div>
          ) : currentView === "personal-info" ? (
            <PersonalInfo onBack={() => setCurrentView("home")} />
          ) : currentView === "current-bills" ? (
            <CurrentBills />
          ) : currentView === "payment-history" ? (
            <PaymentHistory />
          ) : currentView === "download-invoice" ? (
            <DownloadInvoice />
          ) : currentView === "scheduled-maintenance" ? (
            <ScheduledMaintenance />
          ) : currentView === "work-orders" ? (
            <WorkOrders />
          ) : currentView === "service-requests" ? (
            <ServiceRequests />
          ) : currentView === "change-password" ? (
            <ChangePassword />
          ) : currentView === "account-settings" ? (
            <AccountSettings />
          ) : null}
        </div>
      </div>
    </div>
  );
}
