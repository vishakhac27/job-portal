import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import Home from "../recruiter/Home";
import PostJob from "../recruiter/PostJob";
import ManageJobs from "../recruiter/ManageJob";
import Applicants from "../recruiter/Applicants";
import CompanyProfile from "../recruiter/CompanyProfile";

const RecruiterDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [activeTab, setActiveTab] = useState("home");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // 🔥 TABS CONFIG
  const recruiterTabs = [
    { key: "home", label: "Dashboard", component: Home },
    { key: "post", label: "Post Job", component: PostJob },
    { key: "manage", label: "Manage Jobs", component: ManageJobs },
    { key: "applicants", label: "Applicants", component: Applicants },
    { key: "company", label: "Company Profile", component: CompanyProfile },
  ];

  // 🔥 Get active component dynamically
  const ActiveComponent =
    recruiterTabs.find((tab) => tab.key === activeTab)?.component;

  // 🔥 Page titles dynamically
  const pageTitles = recruiterTabs.reduce((acc, tab) => {
    acc[tab.key] = tab.label;
    return acc;
  }, {});

  return (
    <div>

      {/* NAVBAR */}
      <Navbar
        user={user}
        onLogout={handleLogout}
        title={pageTitles[activeTab]}
      />

      {/* SIDEBAR */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        role={user?.role}
        tabs={recruiterTabs}   // 🔥 IMPORTANT
      />

      {/* MAIN CONTENT */}
      <main className="dashboard-content">
        {ActiveComponent && <ActiveComponent user={user} />}
      </main>

    </div>
  );
};

export default RecruiterDashboard;