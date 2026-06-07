import React from "react";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { JobProvider } from "./context/JobContext";

const App = () => {
  return (
    <AuthProvider>
      <JobProvider>
        <AppRoutes />
      </JobProvider>
    </AuthProvider>
  );
};

export default App;