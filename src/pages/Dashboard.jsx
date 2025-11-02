import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard" style={{ padding: "50px", textAlign: "center" }}>
      <h1>Welcome to JobFinder Dashboard 👋</h1>
      <p>Manage your profile, resume, and applied jobs here.</p>

      <button
        onClick={() => navigate("/resume-upload")}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Upload Resume
      </button>
    </div>
  );
}

export default Dashboard;
