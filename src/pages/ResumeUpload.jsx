import React, { useState } from "react";
import axios from "axios";

const ResumeUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  // When user selects a file
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // When user clicks upload
  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a resume to upload!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(res.data.message || "Resume uploaded successfully!");
    } catch (error) {
      console.error(error);
      setMessage("Upload failed! Try again.");
    }
  };

  return (
    <div className="resume-upload-container" style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Welcome to JobFinder Dashboard 👋</h2>
      <p>Manage your profile, resume, and applied jobs here.</p>

      <div style={{ marginTop: "20px" }}>
        {/* Hidden input field to trigger file selection */}
        <input
          type="file"
          id="resumeInput"
          accept=".pdf,.doc,.docx"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        {/* Button that opens gallery / file picker */}
        <button
          onClick={() => document.getElementById("resumeInput").click()}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Upload Resume
        </button>

        {file && <p style={{ marginTop: "10px" }}>Selected: {file.name}</p>}

        <button
          onClick={handleUpload}
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            borderRadius: "8px",
            backgroundColor: "green",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Submit
        </button>

        <p style={{ marginTop: "10px", color: "gray" }}>{message}</p>
      </div>
    </div>
  );
};

export default ResumeUpload;
