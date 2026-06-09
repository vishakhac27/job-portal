import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "../css/sidebar.css";

const Sidebar = ({ activeTab, setActiveTab, role }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItem = (tab, label, icon) => (
    <div
      className={`sidebar-item ${activeTab === tab ? "active" : ""}`}
      onClick={() => {
        setActiveTab(tab);
        setIsOpen(false);
      }}
    >
      {icon} {label}
    </div>
  );

  // ================= STUDENT =================
  const studentMenu = (
    <>
      <h4 className="sidebar-heading">Student Panel</h4>
      {menuItem("home", "Home")}
      {menuItem("jobs", "Browse Jobs")}
      {menuItem("applied", "Applied Jobs")}
      {menuItem("profile", "Profile")}
    </>
  );

  // ================= RECRUITER =================
  const recruiterMenu = (
    <>
      <h4 className="sidebar-heading">Recruiter Panel</h4>
      {menuItem("home", "Home")}
      {menuItem("post", "Post Job")}
      {menuItem("manage", "Manage Jobs")}
      {menuItem("applicants", "Applications")}
      {menuItem("company", "Company Profile")}
    </>
  );

  // ================= ADMIN =================
  const adminMenu = (
    <>
      <h4 className="sidebar-heading">Admin Panel</h4>
      {menuItem("dashboard", "Dashboard")}
      {menuItem("users", "Users")}
      {menuItem("jobs", "Jobs")}
    </>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div className={`sidebar ${isOpen ? "show" : ""}`}>
        {role === "student"
          ? studentMenu
          : role === "recruiter"
          ? recruiterMenu
          : adminMenu}
      </div>
    </>
  );
};

export default Sidebar;