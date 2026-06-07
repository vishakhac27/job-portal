import React, { useState } from "react";
import "../style.css";
import { useJobContext } from "../context/JobContext";

const Applicants = ({ user }) => {
  const { applicants, setApplicants } = useJobContext();
  const [filter, setFilter] = useState("All");

  // Update status
  const updateStatus = (id, status) => {
    const updated = applicants.map((app) =>
      app.id === id ? { ...app, status } : app
    );

    setApplicants(updated);
  };

  // Filter logic
  const filteredApplicants =
    filter === "All"
      ? applicants
      : applicants.filter((a) => (a.status || "Applied") === filter);

  return (
    <div className="container-fluid">

      {/* HEADER */}
      <div className="card welcome-card shadow-sm border-0 p-4 mb-4">
        <h2 className="fw-bold">Applications 📩</h2>
        <p className="text-muted mb-0">
          Manage candidates who applied for your job postings
        </p>
      </div>

      {/* FILTER BAR */}
      <div className="card shadow-sm border-0 p-3 mb-3 d-flex flex-row gap-2">

        {["All", "Applied", "Shortlisted", "Rejected"].map((status) => (
          <button
            key={status}
            className={`btn btn-sm ${
              filter === status ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}

      </div>

      {/* EMPTY STATE */}
      {filteredApplicants.length === 0 ? (
        <div className="card p-4 text-center shadow-sm border-0">
          <h5>No applications found 😕</h5>
        </div>
      ) : (
        filteredApplicants.map((app) => (
          <div
            key={app.id}
            className="card p-3 mb-3 shadow-sm border-0 job-card"
          >

            {/* TOP ROW */}
            <div className="d-flex justify-content-between align-items-center">

              <div>
                <h5 className="mb-1">{app.name}</h5>
                <p className="mb-0 text-muted">{app.email}</p>
              </div>

              {/* STATUS BADGE */}
              <span
                className={`badge ${
                  app.status === "Shortlisted"
                    ? "bg-success"
                    : app.status === "Rejected"
                    ? "bg-danger"
                    : "bg-warning text-dark"
                }`}
              >
                {app.status || "Applied"}
              </span>

            </div>

            {/* JOB INFO */}
            <p className="mt-2 mb-1">
              <strong>Applied For:</strong> {app.jobTitle}
            </p>

            {/* ACTION BUTTONS */}
            <div className="mt-3 d-flex gap-2 flex-wrap">

              <button
                className="btn btn-success btn-sm"
                onClick={() => updateStatus(app.id, "Shortlisted")}
              >
                Shortlist
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => updateStatus(app.id, "Rejected")}
              >
                Reject
              </button>

              <button
                className="btn btn-secondary btn-sm"
                onClick={() => updateStatus(app.id, "Applied")}
              >
                Reset
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
};

export default Applicants;