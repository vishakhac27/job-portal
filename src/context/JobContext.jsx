import React, { createContext, useContext, useEffect, useState } from "react";

const JobContext = createContext();

const safeParse = (key, fallback) => {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ?? fallback;
  } catch (err) {
    console.warn(`Invalid JSON in localStorage: ${key}`);
    return fallback;
  }
};

export const JobProvider = ({ children }) => {
  const [jobs, setJobsState] = useState([]);
  const [applicants, setApplicantsState] = useState([]);
  const [companyProfile, setCompanyProfileState] = useState({});

  // 🔥 INITIAL LOAD (SAFE)
  useEffect(() => {
    setJobsState(safeParse("jobs", []));
    setApplicantsState(safeParse("applicants", []));
    setCompanyProfileState(safeParse("companyProfile", {}));
  }, []);

  // 🔥 JOBS
  const setJobs = (data) => {
    setJobsState(data);
    localStorage.setItem("jobs", JSON.stringify(data));
  };

  // 🔥 APPLICANTS
  const setApplicants = (data) => {
    setApplicantsState(data);
    localStorage.setItem("applicants", JSON.stringify(data));
  };

  // 🔥 COMPANY PROFILE
  const setCompanyProfile = (data) => {
    setCompanyProfileState(data);
    localStorage.setItem("companyProfile", JSON.stringify(data));
  };

  return (
    <JobContext.Provider
      value={{
        jobs,
        setJobs,

        applicants,
        setApplicants,

        companyProfile,
        setCompanyProfile,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJobContext = () => useContext(JobContext);