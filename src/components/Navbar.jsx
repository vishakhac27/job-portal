import React from "react";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ title }) => {
  const { user, logout } = useAuth();

  return (
    <div
      className="bg-white border-bottom px-3 py-2 d-flex justify-content-between align-items-center flex-wrap"
      style={{
        minHeight: "60px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* LEFT */}
      <div>
        <h5 className="mb-0 fw-bold">{title}</h5>
      </div>

      {/* RIGHT */}
      <div className="d-flex align-items-center gap-3 flex-wrap mt-2 mt-md-0">
        <div className="text-md-end">
          <div className="fw-semibold">
            {user?.name || "User"}
          </div>
          <small className="text-muted">
            {user?.email}
          </small>
        </div>

        <button
          className="btn btn-sm btn-danger"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;