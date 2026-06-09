import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Home from "../admin/Home";
import Users from "../admin/Users";
import Jobs from "../admin/Jobs";
import Navbar from "../components/Navbar";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("users")) || []);
    setJobs(JSON.parse(localStorage.getItem("jobs")) || []);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const pageTitles = {
    dashboard: "Admin Dashboard",
    users: "Manage Users",
    jobs: "Manage Jobs",
  };

  return (
    <div>

      {/* NAVBAR */}
      <Navbar
        user={user}
        onLogout={handleLogout}
        title={pageTitles[activeTab]}
      />

      <div className="d-flex">

        {/* SIDEBAR */}
        <Sidebar
          role="admin"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* MAIN CONTENT */}
        <main className="dashboard-content p-4 w-100">

          {activeTab === "dashboard" && (
            <Home users={users} jobs={jobs} />
          )}

          {activeTab === "users" && (
            <Users users={users} setUsers={setUsers} />
          )}

          {activeTab === "jobs" && (
            <Jobs jobs={jobs} setJobs={setJobs} />
          )}

        </main>

      </div>
    </div>
  );
};

export default AdminDashboard;