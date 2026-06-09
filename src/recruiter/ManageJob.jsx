import React, { useState } from "react";
import "../style.css";
import { useJobContext } from "../context/JobContext";

const ManageJobs = ({ user }) => {
  const { jobs, setJobs } = useJobContext();

  const [editJobId, setEditJobId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "",
    salary: "",
  });

  const handleDelete = (id) => {
    const updatedJobs = jobs.filter((job) => job.id !== id);
    setJobs(updatedJobs);
  };

  const handleEdit = (job) => {
    setEditJobId(job.id);
    setForm(job);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedJobs = jobs.map((job) =>
      job.id === editJobId ? { ...job, ...form } : job
    );

    setJobs(updatedJobs);

    setEditJobId(null);

    setForm({
      title: "",
      company: "",
      location: "",
      type: "",
      salary: "",
    });
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container-fluid">

      {/* HEADER */}
      <div className="card welcome-card shadow-sm border-0 p-4 mb-4">
        <h2 className="fw-bold">Manage Your Jobs ⚡</h2>
        <p className="text-muted mb-0">
          Edit, update, or remove your posted job listings
        </p>
      </div>

      {/* SEARCH */}
      <div className="card shadow-sm border-0 p-3 mb-3">
        <input
          className="form-control"
          placeholder="Search jobs by title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* EDIT FORM */}
      {editJobId && (
        <div className="card p-4 shadow-sm mb-3 border-0">
          <h4>Edit Job ✏️</h4>

          <form onSubmit={handleUpdate}>

            <input className="form-control mb-2" name="title" value={form.title} onChange={handleChange} />
            <input className="form-control mb-2" name="company" value={form.company} onChange={handleChange} />
            <input className="form-control mb-2" name="location" value={form.location} onChange={handleChange} />
            <input className="form-control mb-2" name="type" value={form.type} onChange={handleChange} />
            <input className="form-control mb-2" name="salary" value={form.salary} onChange={handleChange} />

            <button className="btn btn-success w-100">
              Update Job
            </button>

          </form>
        </div>
      )}

      {/* JOB LIST */}
      {filteredJobs.length === 0 ? (
        <div className="card p-4 text-center shadow-sm border-0">
          <h5>No jobs found 😕</h5>
        </div>
      ) : (
        filteredJobs.map((job) => (
          <div className="row g-4">
  {jobs.map((job) => (
    <div key={job.id} className="col-md-4">
      <div className="card shadow-sm border-0 job-card">
        <div className="card-body d-flex flex-column">
          <div>
            <h5>{job.title}</h5>

            <p className="text-muted">
              {job.company} • {job.location}
            </p>

            <span className="badge bg-primary">
              {job.type || "Full-Time"}
            </span>

            {job.salary && (
              <p className="mt-3">💰 {job.salary}</p>
            )}
          </div>

          <div className="mt-auto d-flex gap-2">
            <button
              className="btn btn-warning btn-sm flex-fill"
              onClick={() => handleEdit(job)}
            >
              Edit
            </button>

            <button
              className="btn btn-danger btn-sm flex-fill"
              onClick={() => handleDelete(job.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>
        ))
      )}

    </div>
  );
};

export default ManageJobs;