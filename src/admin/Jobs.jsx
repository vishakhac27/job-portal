import React from "react";
import "../style.css"
const Jobs = ({ jobs, setJobs }) => {

  const deleteJob = (id) => {
    const updatedJobs = jobs.filter(
      (job) => job.id !== id
    );

    setJobs(updatedJobs);
    localStorage.setItem(
      "jobs",
      JSON.stringify(updatedJobs)
    );
  };

  return (
    <div>

      <h3 className="fw-bold text-purple mb-4">
        📋 Manage Jobs
      </h3>

      {jobs.length === 0 ? (
        <p className="text-muted">No jobs posted yet</p>
      ) : (
        <div className="row g-3">

          {jobs.map((job) => (
            <div key={job.id} className="col-md-6 col-lg-4">

              <div className="card shadow-sm p-3 h-100">

                <h5 className="mb-1">
                  {job.title}
                </h5>

                <p className="text-muted mb-1">
                  {job.company}
                </p>

                <p className="text-muted small">
                  📍 {job.location || "Not specified"}
                </p>

                {job.salary && (
                  <p className="mb-2">
                    💰 {job.salary}
                  </p>
                )}

                <span className="badge bg-primary mb-3">
                  {job.type || "Full-Time"}
                </span>

                <button
                  className="btn btn-danger btn-sm w-100"
                  onClick={() =>
                    deleteJob(job.id)
                  }
                >
                  Delete Job
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default Jobs;