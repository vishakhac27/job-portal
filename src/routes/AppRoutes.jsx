import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import StudentDashboard from "../pages/StudentDashboard";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import RecruiterDashboard from "../pages/RecruiterDashboard";
import JobDetails from "../pages/JobDetails";
import AdminDashboard from "../pages/AdminDashboard";

const AppRoutes = () => {
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />}>

            </Route>
              <Route path="/login" element={<Login />}>

            </Route>
          
              <Route path="/studentDashboard" element={<StudentDashboard />}>

            </Route>
            <Route path="/sidebar" element={<Sidebar />}>

            </Route>
            <Route path="/navbar" element={<Navbar />}>

            </Route>
            <Route path="/footer" element={<Footer />}>

            </Route>
            <Route path="/recruiterDashboard" element={<RecruiterDashboard />} />
              <Route path="/job/:id" element={<JobDetails />}></Route>

               <Route path="/adminDashboard" element={<AdminDashboard />}>

            </Route>

        </Routes>
        </BrowserRouter>
    )
}
export default AppRoutes;