import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import '../style.css'

// Student Pages
import Home from "../student/Home";
import BrowseJobs from "../student/BrowseJob";
import AppliedJobs from "../student/AppliedJob";
import Profile from "../student/Profile";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [activeTab, setActiveTab] = useState("home");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const pageTitles = {
  home: "Home",
  jobs: "Browse Jobs",
  applied: "Applied Jobs",
  profile: "My Profile",
};
  return (
    <div className="dashboard-container">
     <Navbar
  user={user}
  onLogout={handleLogout}
  title={pageTitles[activeTab]}
/>

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        role={user?.role}
      />

      <main className="dashboard-content">
        {activeTab === "home" && <Home user={user} />}

        {activeTab === "jobs" && <BrowseJobs />}

        {activeTab === "applied" && <AppliedJobs />}

        {activeTab === "profile" && <Profile user={user} />}
      </main>

    
    </div>
  );
};

export default StudentDashboard;