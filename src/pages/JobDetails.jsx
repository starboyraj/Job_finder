import React, { useState } from "react";
import axios from "axios";

const JobDetails = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    company: "",
    location: "",
    salary: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/jobs", formData);
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Failed to post job!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">Post a New Job</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-96 bg-white p-6 rounded shadow">
        <input name="title" placeholder="Job Title" onChange={handleChange} className="border p-2 rounded" />
        <textarea name="description" placeholder="Job Description" onChange={handleChange} className="border p-2 rounded" />
        <input name="company" placeholder="Company" onChange={handleChange} className="border p-2 rounded" />
        <input name="location" placeholder="Location" onChange={handleChange} className="border p-2 rounded" />
        <input name="salary" placeholder="Salary" onChange={handleChange} className="border p-2 rounded" />
        <button type="submit" className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Post Job</button>
      </form>
      {message && <p className="mt-3 text-sm">{message}</p>}
    </div>
  );
};

export default JobDetails;
