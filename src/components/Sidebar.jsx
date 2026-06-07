import React from "react";
import "../css/sidebar.css";

const Sidebar = ({ activeTab, setActiveTab, role }) => {

  const menuItem = (tab, label, icon) => (
    <div
      className={`sidebar-item ${activeTab === tab ? "active" : ""}`}
      onClick={() => setActiveTab(tab)}
    >
      {icon} {label}
    </div>
  );

  const studentMenu = (
    <>
      <h4 className="sidebar-heading">Student Panel</h4>
        {menuItem("home", "Home")}
      {menuItem("jobs", "Browse Jobs")}
      {menuItem("applied", "Applied Jobs")}
  
      {menuItem("profile", "Profile")}
    </>
  );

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
  return (
    <div className="sidebar">
      {role === "student" ?  studentMenu : recruiterMenu  }
     
    </div>
  );
};

export default Sidebar;