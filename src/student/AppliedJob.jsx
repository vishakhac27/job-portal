import React, { useState } from "react";
import "../style.css";
import { useNavigate } from "react-router-dom";
import { useJobContext } from "../context/JobContext";

const BrowseJobs = () => {
  const { jobs } = useJobContext();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      job.title?.toLowerCase().includes(search.toLowerCase()) ||
      job.company?.toLowerCase().includes(search.toLowerCase());

    const matchLocation =
      location === "All" || job.location === location;

    return matchSearch && matchLocation;
  });

  return (
    <div>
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

      <div className="row mt-4">
        {filteredJobs.map((job) => (
          <div className="col-md-4 mb-4" key={job.id}>
            <div className="job-card">

              <h4>{job.title}</h4>
              <p>{job.company}</p>

              {/* VIEW DETAILS BUTTON */}
              <button
                className="btn btn-purple"
                onClick={() => navigate(`/job/${job.id}`)}
              >
                View Details
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrowseJobs;