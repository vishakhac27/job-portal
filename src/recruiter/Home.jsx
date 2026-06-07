import React from "react";
import "../style.css";
import { useJobContext } from "../context/JobContext";

const Home = ({ user }) => {
  const { jobs, applicants } = useJobContext();

const totalJobs = jobs?.length || 0;

const activeJobs = jobs?.filter(
  (job) => job.status !== "Closed"
)?.length || 0;

const totalApplicants = applicants?.length || 0;

const shortlisted = applicants?.filter(
  (app) => app.status === "Shortlisted"
)?.length || 0;

  return (
    <div className="container-fluid">

      {/* WELCOME */}
      <div className="card welcome-card shadow-sm border-0 p-4 mb-4">
        <h2 className="fw-bold">
          Welcome Back, {user?.name || "Recruiter"} 👋
        </h2>
        <p className="text-muted mb-0">
          Manage your job postings, track applicants, and hire top talent faster.
        </p>
      </div>

      {/* STATS */}
      <div className="row g-4">

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-primary fw-bold">{totalJobs}</h3>
            <p className="mb-0">Total Jobs</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-success fw-bold">{activeJobs}</h3>
            <p className="mb-0">Active Jobs</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-warning fw-bold">{totalApplicants}</h3>
            <p className="mb-0">Applicants</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-danger fw-bold">{shortlisted}</h3>
            <p className="mb-0">Shortlisted</p>
          </div>
        </div>

      </div>

      {/* RECENT ACTIVITY (dynamic) */}
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-body">

          <h5 className="mb-3">Recent Activity</h5>

          <table className="table">
            <thead>
              <tr>
                <th>Activity</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {applicants.slice(0, 4).map((app, index) => (
                <tr key={index}>
                  <td>
                    New application for {app.jobTitle}
                  </td>
                  <td>
                    <span className="badge bg-primary">
                      {app.status || "Applied"}
                    </span>
                  </td>
                </tr>
              ))}

              {jobs.slice(0, 2).map((job, index) => (
                <tr key={index}>
                  <td>
                    Job "{job.title}" posted successfully
                  </td>
                  <td>
                    <span className="badge bg-success">
                      Posted
                    </span>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>

      {/* TIPS */}
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-body">
          <h5>Hiring Tips</h5>

          <ul>
            <li>Write clear and detailed job descriptions.</li>
            <li>Respond to applicants quickly.</li>
            <li>Shortlist based on skills, not just resumes.</li>
            <li>Keep your company profile updated.</li>
          </ul>
        </div>
      </div>

    </div>
  );
};

export default Home;