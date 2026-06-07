import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBriefcase, FaUsers, FaRocket } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style.css";
import Footer from "../components/Footer";

const Home = () => {
  const navigate = useNavigate();

  // HERO ANIMATION
  const heroVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  // FEATURES STAGGER ANIMATION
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
    <div className="hero d-flex align-items-center">
      <div className="container">

        {/* HERO SECTION */}
        <motion.div
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <span className="hero-badge">🚀 Your Career Starts Here</span>

          <h1 className="display-2 fw-bold mt-4">
            Find Opportunities That Match Your Skills
          </h1>

          <p className="hero-subtitle mt-3">
            Discover opportunities, connect with recruiters, and take the next step in your career.
          </p>

          {/* SEARCH BOX */}
          <div className="search-box mt-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search jobs..."
            />
            <button className="btn btn-purple">Search</button>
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
          {/* FEATURE 1 */}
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

          {/* FEATURE 2 */}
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

          {/* FEATURE 3 */}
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
              <p>Build your future with the right career opportunities.</p>
            </motion.div>
          </div>
        </motion.div>

        {/* FOOTER */}
        <Footer />

      </div>
    </div>
  );
};

export default Home;