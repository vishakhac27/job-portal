import React, { useState } from "react";
import "../style.css";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, setUser } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    location: "",
    skills: "",
    degree: "",
    college: "",
    year: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    const updatedUser = {
      ...user,
      name: form.name,
      email: form.email,
    };

    setUser(updatedUser); // 🔥 updates globally

    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-page">

      {/* HEADER */}
      <div className="profile-header card shadow border-0">
        <div className="card-body text-center">

          <img
            src={`https://ui-avatars.com/api/?name=${form.name || "User"}&background=6A0DAD&color=fff&size=150`}
            alt="Profile"
            className="profile-avatar"
          />

          <h2 className="mt-3">{form.name}</h2>
          <p className="text-muted">{form.email}</p>

          <span className="profile-badge">
            {user?.role}
          </span>

        </div>
      </div>

      <div className="row mt-4">

        {/* PERSONAL INFO */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 profile-card">
            <div className="card-body">

              <h4>Personal Information</h4>

              <input
                name="name"
                className="form-control mb-3"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
              />

              <input
                name="email"
                className="form-control mb-3"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />

              <input
                name="phone"
                className="form-control mb-3"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
              />

              <input
                name="location"
                className="form-control"
                placeholder="Location"
                value={form.location}
                onChange={handleChange}
              />

            </div>
          </div>
        </div>

        {/* SKILLS */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 profile-card">
            <div className="card-body">

              <h4>Skills</h4>

              <textarea
                name="skills"
                className="form-control"
                rows="6"
                placeholder="React, JavaScript, PHP..."
                value={form.skills}
                onChange={handleChange}
              />

            </div>
          </div>
        </div>

      </div>

      {/* EDUCATION */}
      <div className="card shadow-sm border-0 mt-4 profile-card">
        <div className="card-body">

          <h4>Education</h4>

          <input
            name="degree"
            className="form-control mb-3"
            placeholder="Degree"
            value={form.degree}
            onChange={handleChange}
          />

          <input
            name="college"
            className="form-control mb-3"
            placeholder="College Name"
            value={form.college}
            onChange={handleChange}
          />

          <input
            name="year"
            className="form-control"
            placeholder="Passing Year"
            value={form.year}
            onChange={handleChange}
          />

        </div>
      </div>

      {/* SAVE */}
      <div className="mt-4 text-end">
        <button className="btn btn-purple px-4" onClick={handleSave}>
          Save Profile
        </button>
      </div>

    </div>
  );
};

export default Profile;