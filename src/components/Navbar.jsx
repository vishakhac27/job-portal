import React from "react";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ title }) => {
  const { user, logout } = useAuth();

  return (
    <div
      style={{
        height: "60px",
        background: "#ffffff",
        marginLeft: "240px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        borderBottom: "1px solid #ddd",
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
      <div className="d-flex align-items-center gap-3">

        {/* USER INFO */}
        <div className="text-end">
          <div style={{ fontWeight: "600" }}>
            {user?.name || "User"}
          </div>
          <small className="text-muted">
            {user?.email}
          </small>
        </div>

        {/* LOGOUT */}
        <button className="btn btn-sm btn-danger" onClick={logout}>
          Logout
        </button>

      </div>
    </div>
  );
};

export default Navbar;