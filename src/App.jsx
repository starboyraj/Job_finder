import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import JobFinderUI from "./components/JobFinderUI"; // main page
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import JobDetails from "./pages/JobDetails";
import ResumeUpload from "./pages/ResumeUpload";
import CompanyDashboard from "./pages/CompanyDashboard";
import Dashboard from "./pages/Dashboard";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<JobFinderUI />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/job-details" element={<JobDetails />} />
        <Route path="/upload" element={<ResumeUpload />} />
        <Route path="/company-dashboard" element={<CompanyDashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
