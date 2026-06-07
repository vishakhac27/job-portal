import React from "react";
import "../style.css";

const Footer = () => {
  return (
    <footer className="footer mt-5">

      <div className="container py-5">

        <div className="row">

          {/* BRAND */}
          <div className="col-md-4 mb-4">
            <h3 className="fw-bold text-purple">JobPortal</h3>
            <p className="text-muted">
              Find your dream job or hire top talent faster.
              A simple and powerful job management platform.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="col-md-2 mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Home</a></li>
              <li><a href="#" className="footer-link">Browse Jobs</a></li>
              <li><a href="#" className="footer-link">Applied Jobs</a></li>
              <li><a href="#" className="footer-link">Profile</a></li>
            </ul>
          </div>

          {/* FOR RECRUITERS */}
          <div className="col-md-3 mb-4">
            <h5>For Recruiters</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Post a Job</a></li>
              <li><a href="#" className="footer-link">Manage Jobs</a></li>
              <li><a href="#" className="footer-link">View Applicants</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-md-3 mb-4">
            <h5>Contact</h5>
            <p className="text-muted mb-1">📧 support@jobportal.com</p>
            <p className="text-muted mb-1">📞 +91 98765 43210</p>
            <p className="text-muted">📍 India</p>
          </div>

        </div>

        <hr />

        <div className="text-center text-muted">
          © {new Date().getFullYear()} JobPortal. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;