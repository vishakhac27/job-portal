import React from "react";
import "../style.css";
import { useJobContext } from "../context/JobContext";

const Home = ({ user }) => {
  const { jobs, applicants } = useJobContext();

  // user applications
  const userApplications =
    applicants?.filter((app) => app.email === user?.email) || [];

  const appliedCount = userApplications.length;

  const savedCount = 0;

  // REAL profile completion logic
  const profileFields = [
    user?.name,
    user?.email,
    user?.phone,
  ];

  const filledFields = profileFields.filter(Boolean).length;
  const profileCompletion = Math.round(
    (filledFields / profileFields.length) * 100
  );

  return (
    <div className="container-fluid">

      {/* WELCOME */}
      <div className="card welcome-card shadow-sm border-0 p-4 mb-4">
        <h2 className="fw-bold">
          Welcome Back, {user?.name || user?.email?.split("@")[0]} 👋
        </h2>
        <p className="text-muted mb-0">
          Track your applications, discover opportunities, and build your career.
        </p>
      </div>

      {/* STATS */}
      <div className="row g-4">

        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-primary fw-bold">{appliedCount}</h3>
            <p className="mb-0">Applied Jobs</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-success fw-bold">{savedCount}</h3>
            <p className="mb-0">Saved Jobs</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-warning fw-bold">{profileCompletion}%</h3>
            <p className="mb-0">Profile Completion</p>
          </div>
        </div>

      </div>

      {/* RECENT APPLICATIONS */}
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-body">

          <h5 className="mb-3">Recent Applications</h5>

          {userApplications.length === 0 ? (
            <p className="text-muted">No applications yet</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Job Role</th>
                  <th>Company</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {userApplications.slice(0, 5).map((app) => (
                  <tr key={app.id}>
                    <td>{app.jobTitle}</td>
                    <td>{app.company || "N/A"}</td>
                    <td>
                      <span
                        className={`badge ${
                          app.status === "Shortlisted"
                            ? "bg-success"
                            : app.status === "Rejected"
                            ? "bg-danger"
                            : "bg-primary"
                        }`}
                      >
                        {app.status || "Applied"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>
      </div>

      {/* TIPS */}
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-body">
          <h5>Career Tips</h5>

          <ul>
            <li>Complete your profile to increase visibility.</li>
            <li>Upload your latest resume.</li>
            <li>Apply to jobs matching your skills.</li>
            <li>Track application status regularly.</li>
          </ul>
        </div>
      </div>

    </div>
  );
};

export default Home;