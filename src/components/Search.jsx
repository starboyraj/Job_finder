import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const Search = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialQuery = params.get("query") || "";

  const [query, setQuery] = useState(initialQuery);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔍 Fetch jobs from backend API
  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!query.trim()) return alert("Please enter a job title or company name");

    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:5000/api/jobs?search=${query}`
      );
      setJobs(response.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🚀 Auto search if query is in URL
  useEffect(() => {
    if (initialQuery) {
      handleSearch();
    }
  }, [initialQuery]);

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">Available Jobs</h1>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="flex justify-center gap-2 max-w-xl mx-auto mb-8"
      >
        <input
          type="text"
          placeholder="Search by title or company..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-5 py-2 rounded-md hover:opacity-90"
        >
          Search
        </button>
      </form>

      {/* Loading State */}
      {loading && <p className="text-center text-gray-500">Loading jobs...</p>}

      {/* Jobs List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold mb-1">{job.title}</h2>
              <p className="text-gray-600">{job.company}</p>
              <p className="text-gray-500">{job.location}</p>
              <p className="mt-2 text-sm text-gray-400">
                {job.type} • {job.salaryRange || "Salary not specified"}
              </p>
            </div>
          ))
        ) : (
          !loading && (
            <p className="text-center text-gray-500">
              No jobs found. Try another search.
            </p>
          )
        )}
      </div>
    </div>
  );
};

export default Search;

