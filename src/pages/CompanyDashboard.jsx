import React, { useState } from "react";
import axios from "axios";

export default function CompanyDashboard() {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
    skills: "", // comma separated string
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.location || !formData.description)
      return alert("Please fill all required fields!");

    try {
      // Convert comma-separated skills into array
      const jobData = {
        ...formData,
        skills: formData.skills.split(",").map((skill) => skill.trim()),
      };

      const res = await axios.post("http://localhost:5000/api/jobs", jobData);
      alert(res.data.message);

      setFormData({
        title: "",
        company: "",
        location: "",
        salary: "",
        description: "",
        skills: "",
      });
    } catch (err) {
      console.error("Error posting job:", err);
      alert("Failed to post job!");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white shadow-md rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-6">Post a New Job</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />
        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />
        <input
          type="text"
          name="salary"
          placeholder="Salary"
          value={formData.salary}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />
        <textarea
          name="description"
          placeholder="Job Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          rows="4"
        ></textarea>
        <input
          type="text"
          name="skills"
          placeholder="Skills (comma separated e.g. React, Node, MongoDB)"
          value={formData.skills}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
        >
          Post Job
        </button>
      </form>
    </div>
  );
}
