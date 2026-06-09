import React, { useState } from "react";
import "../style.css";
import { useJobContext } from "../context/JobContext";

const PostJob = ({ user }) => {
  const { jobs, setJobs } = useJobContext();

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-Time",
    salary: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.company || !form.location) {
      alert("Please fill required fields");
      return;
    }

    const newJob = {
      id: Date.now(),
      ...form,
      postedBy: user?.email,
      createdAt: new Date().toLocaleDateString(),
    };

    // ✅ GLOBAL STATE UPDATE (NO LOCAL STORAGE)
    setJobs([newJob, ...jobs]);

    alert("Job posted successfully!");

    setForm({
      title: "",
      company: "",
      location: "",
      type: "Full-Time",
      salary: "",
      description: "",
    });
  };

  return (
    <div className="container-fluid">

      {/* HEADER */}
      <div className="card border-0 shadow-sm p-4 mb-4 welcome-card">
        <h2 className="fw-bold">🚀 Create a Job Posting</h2>
        <p className="text-muted mb-0">
          Attract top talent with a clear and structured job post
        </p>
      </div>

      {/* FORM CARD */}
      <div
        className="card border-0 shadow-lg p-4"
        style={{
          borderRadius: "16px",
          background: "linear-gradient(145deg, #ffffff, #f7f9fc)",
        }}
      >

        <h5 className="mb-4 fw-bold">Job Information</h5>

        <form onSubmit={handleSubmit}>

          <div className="row g-3">

            <div className="col-md-6">
              <label className="form-label fw-semibold">Job Title</label>
              <input
                className="form-control custom-input"
                placeholder="e.g. Frontend Developer"
                name="title"
                value={form.title}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Company Name</label>
              <input
                className="form-control custom-input"
                placeholder="e.g. TechNova"
                name="company"
                value={form.company}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Location</label>
              <input
                className="form-control custom-input"
                placeholder="e.g. Remote / Mumbai"
                name="location"
                value={form.location}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Job Type</label>
              <select
                className="form-control custom-input"
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                <option>Full-Time</option>
                <option>Part-Time</option>
                <option>Internship</option>
                <option>Contract</option>
              </select>
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold">Salary (optional)</label>
              <input
                className="form-control custom-input"
                placeholder="e.g. 8 LPA"
                name="salary"
                value={form.salary}
                onChange={handleChange}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold">Job Description</label>
              <textarea
                className="form-control custom-input"
                placeholder="Describe responsibilities, skills, experience..."
                name="description"
                rows="5"
                value={form.description}
                onChange={handleChange}
              />
            </div>

          </div>

          {/* BUTTON */}
         
  <button
  className="btn btn-purple mt-4 py-2 fw-bold "
  style={{ width: "fit-content" }}
>
  🚀 Publish Job
</button>
        </form>
     
      </div>
      
    </div>
  );
};

export default PostJob;