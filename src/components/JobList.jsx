import React, { useEffect, useState } from "react";
import axios from "axios";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Fetch jobs (with optional search term)
  const fetchJobs = async (searchTerm = "") => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`http://localhost:5000/api/jobs?search=${searchTerm}`);
      setJobs(res.data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setError("Failed to load jobs. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch all jobs initially
  useEffect(() => {
    fetchJobs();
  }, []);

  // 🔹 Debounce search (wait 400ms after typing)
  useEffect(() => {
    const delay = setTimeout(() => {
      fetchJobs(query.trim());
    }, 400);
    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Find Your Dream Job</h1>
        <p className="text-gray-500">Search jobs by title, company, or skills</p>

        <div className="mt-6 flex justify-center">
          <input
            type="text"
            placeholder="Search (e.g., Frontend, Backend, Full Stack...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-1/2 border border-gray-300 rounded-l-full px-5 py-3 outline-none text-gray-700"
          />
          <button
            onClick={() => fetchJobs(query)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-r-full hover:bg-indigo-700 transition"
          >
            Search
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <p className="text-center col-span-3 text-gray-500">Loading jobs...</p>
        ) : error ? (
          <p className="text-center col-span-3 text-red-500">{error}</p>
        ) : jobs.length > 0 ? (
          jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white border rounded-2xl p-6 shadow hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-1">{job.title}</h3>
              <p className="text-gray-600 font-medium">{job.company}</p>
              <p className="text-gray-500 text-sm mb-2">{job.location}</p>

              <p className="text-gray-700 text-sm line-clamp-3">{job.description}</p>

              {job.skills?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {job.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-indigo-600 font-semibold mt-3">
                💰 {job.salary || "Not specified"}
              </p>
            </div>
          ))
        ) : (
          <p className="text-center col-span-3 text-gray-500">No jobs found 😔</p>
        )}
      </div>
    </div>
  );
}


