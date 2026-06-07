import React from "react";

const JobCard = ({ job }) => {
  const handleApply = () => {
    alert(`Applied for ${job.title}`);
  };

  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h5>{job.title}</h5>
        <p>🏢 {job.company}</p>
        <p>📍 {job.location}</p>

        <button className="btn btn-primary w-100" onClick={handleApply}>
          Apply
        </button>
      </div>
    </div>
  );
};

export default JobCard;