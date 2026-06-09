import React from "react";
import "../style.css";

const Home = ({ users, jobs }) => {
  const studentCount =
    users.filter((u) => u.role === "student").length || 0;

  const recruiterCount =
    users.filter((u) => u.role === "recruiter").length || 0;

  const totalJobs = jobs?.length || 0;

  const activeJobs =
    jobs?.filter((job) => job.status !== "Closed").length || 0;

  return (
    <div className="container-fluid">

      {/* WELCOME CARD */}
      <div className="card shadow-sm border-0 p-4 mb-4">
        <h2 className="fw-bold">
          🛡️ Admin Control Panel
        </h2>

        <p className="text-muted mb-0">
          Monitor users, manage jobs, and control platform activity from one place.
        </p>
      </div>

      {/* STATS */}
      <div className="row g-4">

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-primary fw-bold">
              {studentCount}
            </h3>
            <p className="mb-0">Students</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-success fw-bold">
              {recruiterCount}
            </h3>
            <p className="mb-0">Recruiters</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-warning fw-bold">
              {totalJobs}
            </h3>
            <p className="mb-0">Total Jobs</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <h3 className="text-danger fw-bold">
              {activeJobs}
            </h3>
            <p className="mb-0">Active Jobs</p>
          </div>
        </div>

      </div>

      {/* RECENT ACTIVITY */}
      <div className="card shadow-sm border-0 mt-4">

        <div className="card-body">

          <h5 className="mb-3">Recent Platform Activity</h5>

          <table className="table table-hover">

            <thead>
              <tr>
                <th>Activity</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {/* Latest Users */}
              {users.slice(0, 3).map((user, index) => (
                <tr key={index}>
                  <td>
                    New {user.role} registered: {user.name}
                  </td>
                  <td>
                    <span className="badge bg-primary">
                      Registered
                    </span>
                  </td>
                </tr>
              ))}

              {/* Latest Jobs */}
              {jobs.slice(0, 3).map((job, index) => (
                <tr key={index}>
                  <td>
                    Job "{job.title}" posted
                  </td>
                  <td>
                    <span className="badge bg-success">
                      Active
                    </span>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>

      {/* ADMIN INSIGHTS */}
      <div className="card shadow-sm border-0 mt-4 p-4">

        <h5>Admin Insights</h5>

        <ul className="mb-0">
          <li>Monitor suspicious or inactive users regularly.</li>
          <li>Remove spam or duplicate job postings.</li>
          <li>Ensure recruiters respond to applicants.</li>
          <li>Maintain platform quality and trust.</li>
        </ul>

      </div>

    </div>
  );
};

export default Home;