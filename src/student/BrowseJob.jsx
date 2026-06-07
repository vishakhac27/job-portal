import React, { useState } from "react";
import "../style.css";
import { useNavigate } from "react-router-dom";
import { useJobContext } from "../context/JobContext";

const BrowseJobs = () => {
  const { jobs, applicants, setApplicants } = useJobContext();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");

  const safeJobs = jobs || [];

  // APPLY FUNCTION 🔥
  const handleApply = (job) => {
    const user = JSON.parse(localStorage.getItem("user"));

    const alreadyApplied = applicants?.some(
      (app) => app.jobId === job.id && app.email === user.email
    );

    if (alreadyApplied) {
      alert("You already applied for this job!");
      return;
    }

    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      email: user.email,
      name: user.name,
      status: "Applied",
    };

    setApplicants([...applicants, newApplication]);

    alert("Application submitted!");
  };

  // FILTER LOGIC
 const filteredJobs = (jobs || []).filter((job) => {
  const title = job?.title?.toLowerCase() || "";
  const company = job?.company?.toLowerCase() || "";
  const loc = job?.location || "";

  const matchSearch =
    title.includes(search.toLowerCase()) ||
    company.includes(search.toLowerCase());

  const matchLocation =
    location === "All" || loc === location;

  return matchSearch && matchLocation;
});

  return (
    <div>

      {/* HEADER */}
      <div className="jobs-header card-background">
        <h2>Browse Jobs</h2>

        <div className="job-filters">

          <input
            type="text"
            placeholder="Search jobs..."
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-select"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="All">All Locations</option>
            <option value="Remote">Remote</option>
            <option value="Pune">Pune</option>
            <option value="Nagpur">Nagpur</option>
          </select>

        </div>
      </div>

      {/* JOB LIST */}
      <div className="row mt-4">

        {filteredJobs.length === 0 ? (
          <div className="col-12">
            <div className="card p-4 text-center shadow-sm border-0">
              <h5>No jobs found 😕</h5>
              <p className="text-muted">
                Try changing search or location filters
              </p>
            </div>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div className="col-md-4 mb-4" key={job.id}>

              <div className="job-card">

                <h4>{job.title}</h4>
                <p className="company-name">{job.company}</p>

                <div className="job-details">
                  <p>📍 {job.location}</p>
                  <p>💰 {job.salary}</p>
                  <p>💼 {job.experience}</p>
                </div>

                <div className="d-flex gap-2 mt-3">

                  {/* APPLY */}
                  <button
                    className="btn btn-purple"
                    onClick={() => handleApply(job)}
                  >
                    Apply Now
                  </button>

                  {/* VIEW */}
                 <button
  className="btn btn-outline-purple"
  onClick={() => navigate(`/job/${job.id}`)}
>
  View Details
</button>

                </div>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default BrowseJobs;