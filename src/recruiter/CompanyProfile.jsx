import React, { useState, useEffect } from "react";
import "../style.css";
import { useJobContext } from "../context/JobContext";

const CompanyProfile = ({ user }) => {
  const { companyProfile, setCompanyProfile } = useJobContext();

  const [profile, setProfile] = useState({
    companyName: "",
    email: "",
    website: "",
    location: "",
    description: "",
    industry: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  // Load from global context
  useEffect(() => {
    if (companyProfile) {
      setProfile(companyProfile);
    }
  }, [companyProfile]);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    // ✅ GLOBAL UPDATE (NO LOCAL STORAGE)
    setCompanyProfile(profile);

    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="container-fluid">

      {/* HEADER */}
      <div className="card welcome-card shadow-sm border-0 p-4 mb-4">
        <h2 className="fw-bold">Company Profile 🏢</h2>
        <p className="text-muted mb-0">
          Manage your company identity visible to job seekers
        </p>
      </div>

      {/* CONTENT CARD */}
      <div className="card shadow-sm border-0 p-4">

        {!isEditing ? (
          <>
            {/* VIEW MODE */}

            <div className="row g-3">

              <div className="col-md-6">
                <div className="p-3 border rounded">
                  <h6 className="text-muted">Company Name</h6>
                  <h5>{profile.companyName || "Not set"}</h5>
                </div>
              </div>

              <div className="col-md-6">
                <div className="p-3 border rounded">
                  <h6 className="text-muted">Email</h6>
                  <h5>{profile.email || user?.email}</h5>
                </div>
              </div>

              <div className="col-md-6">
                <div className="p-3 border rounded">
                  <h6 className="text-muted">Website</h6>
                  <h5>{profile.website || "Not set"}</h5>
                </div>
              </div>

              <div className="col-md-6">
                <div className="p-3 border rounded">
                  <h6 className="text-muted">Location</h6>
                  <h5>{profile.location || "Not set"}</h5>
                </div>
              </div>

              <div className="col-md-6">
                <div className="p-3 border rounded">
                  <h6 className="text-muted">Industry</h6>
                  <h5>{profile.industry || "Not set"}</h5>
                </div>
              </div>

              <div className="col-12">
                <div className="p-3 border rounded">
                  <h6 className="text-muted">Description</h6>
                  <p className="mb-0">
                    {profile.description || "No description added"}
                  </p>
                </div>
              </div>

            </div>

            <button
              className="btn btn-primary mt-4 w-100"
              onClick={() => setIsEditing(true)}
            >
              ✏️ Edit Company Profile
            </button>
          </>
        ) : (
          <>
            {/* EDIT MODE */}

            <h5 className="mb-3">Edit Company Information</h5>

            <form onSubmit={handleSave}>

              <div className="row g-3">

                <div className="col-md-6">
                  <input
                    className="form-control"
                    name="companyName"
                    placeholder="Company Name"
                    value={profile.companyName}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control"
                    name="email"
                    placeholder="Email"
                    value={profile.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control"
                    name="website"
                    placeholder="Website"
                    value={profile.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control"
                    name="location"
                    placeholder="Location"
                    value={profile.location}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control"
                    name="industry"
                    placeholder="Industry"
                    value={profile.industry}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12">
                  <textarea
                    className="form-control"
                    name="description"
                    rows="5"
                    placeholder="Company Description"
                    value={profile.description}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="d-flex gap-2 mt-4">

                <button className="btn btn-success w-100">
                  💾 Save Profile
                </button>

                <button
                  type="button"
                  className="btn btn-secondary w-100"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>

              </div>

            </form>
          </>
        )}

      </div>

    </div>
  );
};

export default CompanyProfile;