import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBriefcase, FaUsers, FaRocket } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style.css";
import Footer from "../components/Footer";

const Home = () => {
  const navigate = useNavigate();

  const heroVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <>
      {/* NAVBAR */}
     <nav className="navbar navbar-expand-lg bg-white shadow-sm ">
  <div className="container">
    <a className="navbar-brand d-flex align-items-center" href="/">
      <div className="logo-icon me-2">
        <FaRocket />
      </div>

      <span className="fw-bold fs-3">
        <span className="text-purple">Talent</span>
        <span className="text-orange">Hub</span>
      </span>
    </a>

    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto me-0 fw-semibold">
        <li className="nav-item">
          <a className="nav-link" href="#home">
            Home
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#about">
            About
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#contact">
            Contact
          </a>
        </li>
      </ul>

      {/* Login Button */}
     <button
  className="btn btn-purple  px-4 ms-lg-3"
  onClick={() => navigate("/login")}
>
  Login/Register
</button>
    </div>
  </div>
</nav>

      {/* HERO SECTION */}
      <div className="hero d-flex align-items-center" id="home">
        <div className="container mt-0">
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <span className="hero-badge">
              🚀 Your Career Starts Here
            </span>

            <h1 className="display-2 fw-bold mt-4">
              Find Opportunities That Match Your Skills
            </h1>

            <p className="hero-subtitle mt-3">
              Discover opportunities, connect with recruiters, and take the
              next step in your career.
            </p>

            {/* SEARCH */}
            <div className="search-box mt-4">
              <input
                type="text"
                className="form-control"
                placeholder="Search jobs..."
              />
              <button className="btn btn-purple">
                Search
              </button>
            </div>

            {/* BUTTONS */}
            <div className="mt-4">
              <button
                className="btn btn-purple btn-lg me-3"
                onClick={() => navigate("/login")}
              >
                Get Started
              </button>

              <button
                className="btn btn-outline-dark btn-lg"
                onClick={() => navigate("/jobs")}
              >
                Explore Jobs
              </button>
            </div>
          </motion.div>

          {/* STATS */}
          <div className="row text-center mt-5">
            <div className="col-md-4">
              <h2>500+</h2>
              <p>Jobs Available</p>
            </div>

            <div className="col-md-4">
              <h2>2000+</h2>
              <p>Active Candidates</p>
            </div>

            <div className="col-md-4">
              <h2>100+</h2>
              <p>Recruiters</p>
            </div>
          </div>

          {/* FEATURES */}
          <motion.div
            className="row mt-5 g-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="col-md-4">
              <motion.div
                variants={itemVariants}
                className="feature-card"
                whileHover={{
                  y: -8,
                  scale: 1.03,
                  transition: { duration: 0.2 },
                }}
              >
                <FaBriefcase size={40} />
                <h5 className="mt-3">Easy Job Search</h5>
                <p>Find jobs that match your skills and interests.</p>
              </motion.div>
            </div>

            <div className="col-md-4">
              <motion.div
                variants={itemVariants}
                className="feature-card"
                whileHover={{
                  y: -8,
                  scale: 1.03,
                  transition: { duration: 0.2 },
                }}
              >
                <FaUsers size={40} />
                <h5 className="mt-3">Connect with Recruiters</h5>
                <p>Reach recruiters and explore new opportunities.</p>
              </motion.div>
            </div>

            <div className="col-md-4">
              <motion.div
                variants={itemVariants}
                className="feature-card"
                whileHover={{
                  y: -8,
                  scale: 1.03,
                  transition: { duration: 0.2 },
                }}
              >
                <FaRocket size={40} />
                <h5 className="mt-3">Career Growth</h5>
                <p>
                  Build your future with the right career opportunities.
                </p>
              </motion.div>
            </div>
          </motion.div>
           
          <section id="about" className="about-section py-5 mt-">
  <div className="container">
    <div className="text-center mb-5">
      <span className="hero-badge">
              ABOUT US
            </span>
      <h2 className="section-title mt-3">Why Choose TalentHub?</h2>
     <p className="section-subtitle">
  TalentHub is dedicated to helping job seekers discover meaningful career
  opportunities while enabling recruiters to find the right talent quickly
  and efficiently. Our platform simplifies the hiring process, creates
  valuable professional connections, and supports career growth through a
  seamless and user-friendly experience.
</p>
    </div>

    <div className="row g-4">
      <div className="col-md-4">
        <div className="about-card">
          <FaBriefcase size={40} />
          <h5>Thousands of Jobs</h5>
          <p>
            Explore opportunities from startups to top enterprises.
          </p>
        </div>
      </div>

      <div className="col-md-4">
        <div className="about-card">
          <FaUsers size={40} />
          <h5>Top Recruiters</h5>
          <p>
            Connect directly with recruiters looking for talent.
          </p>
        </div>
      </div>

      <div className="col-md-4">
        <div className="about-card">
          <FaRocket size={40} />
          <h5>Career Growth</h5>
          <p>
            Build a successful future with the right opportunities.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="contact" className="contact-section py-5">
  <div className="container">
    <div className="text-center mb-5">
       <span className="hero-badge">
             CONTACT US
            </span>
      <h2 className="section-title mt-3">Get In Touch</h2>
      <p className="section-subtitle">
        Have questions? We'd love to hear from you.
      </p>
    </div>

    <div className="row justify-content-center">
      <div className="col-lg-7">
        <div className="contact-card">
          <form>
            <div className="mb-3">
              <input
                type="text"
                className="form-control custom-input"
                placeholder="Your Name"
              />
            </div>

            <div className="mb-3">
              <input
                type="email"
                className="form-control custom-input"
                placeholder="Your Email"
              />
            </div>

            <div className="mb-3">
              <textarea
                className="form-control custom-input"
                rows="5"
                placeholder="Your Message"
              ></textarea>
            </div>

            <button className="btn btn-purple w-100">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Home;