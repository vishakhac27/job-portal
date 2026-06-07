import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useJobContext } from "../context/JobContext";
import "../style.css";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs } = useJobContext();

  const job = jobs.find((j) => String(j.id) === String(id));

  if (!job) {
    return (
      <div className="container mt-5 text-center">
        <h3>Job not found 😕</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      {/* HEADER CARD */}
      <div
        className="card shadow-sm border-0 p-4 mb-4 text-white"
        style={{
          background: "linear-gradient(135deg, #6A0DAD, #8E44AD)",
          borderRadius: "12px",
        }}
      >
        <h2 className="mb-1">{job.title}</h2>
        <p className="mb-0 opacity-75">{job.company}</p>
      </div>

      {/* DETAILS */}
      <div className="card shadow-sm border-0 p-4">

        <div className="row">

          {/* LEFT SIDE */}
          <div className="col-md-8">

            <h5 className="mb-3">Job Description</h5>
            <p className="text-muted">
              {job.description || "No description provided for this job."}
            </p>

            <hr />

            <h5 className="mb-3">Requirements</h5>
            <ul className="text-muted">
              <li>Strong problem-solving skills</li>
              <li>Good understanding of development</li>
              <li>Team collaboration mindset</li>
            </ul>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-md-4">

            <div className="p-3 border rounded mb-3">
              <h6 className="text-muted">📍 Location</h6>
              <p className="fw-bold mb-0">{job.location}</p>
            </div>

            <div className="p-3 border rounded mb-3">
              <h6 className="text-muted">💼 Job Type</h6>
              <span className="badge bg-primary">
                {job.type || "Full-Time"}
              </span>
            </div>

            <div className="p-3 border rounded mb-3">
              <h6 className="text-muted">💰 Salary</h6>
              <p className="fw-bold mb-0">{job.salary || "Not Disclosed"}</p>
            </div>

          </div>

        </div>

        {/* BUTTONS */}
        <div className="d-flex gap-2 mt-4">

          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>

          <button className="btn btn-purple">
            Apply Now 🚀
          </button>

        </div>

      </div>
    </div>
  );
};

export default JobDetails;