import React, { useState } from "react";
import axios from "axios";

export default function JobFinderUI() {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Handle Search
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5000/api/jobs?search=${search}`
      );
      setJobs(res.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Fixed Header */}
      <header className="w-full fixed top-0 left-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-5 px-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
              JF
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-800">JobFinder</h1>
              <p className="text-sm text-gray-500">
                Professional jobs, curated for you
              </p>
            </div>
          </div>

          {/* ✅ Navigation */}
          <nav className="flex items-center gap-4">
            <button className="px-4 py-2 rounded-md hover:bg-gray-100">
              Explore
            </button>
            <button className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:opacity-95 transition">
              Post a Job
            </button>
            {/* ✅ Added Auth Buttons */}
            <a
              href="/login"
              className="px-4 py-2 rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50 transition"
            >
              Login
            </a>
            <a
              href="/signup"
              className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:opacity-95 transition"
            >
              Sign Up
            </a>
          </nav>
        </div>
      </header>

      {/* ✅ Content below header */}
      <main className="pt-16 sm:pt-20 overflow-x-hidden">
        {/* ✅ Hero Section */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 px-6 text-center shadow-md">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Find Your Dream Job
          </h1>
          <p className="text-lg md:text-xl text-gray-100">
            Explore curated jobs that match your skills
          </p>

          {/* ✅ Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-8 max-w-2xl mx-auto flex bg-white rounded-full shadow-lg overflow-hidden"
          >
            <input
              type="text"
              placeholder="Search jobs (e.g., Frontend, Backend...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-grow px-6 py-3 text-gray-700 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-700 transition-all"
            >
              Search
            </button>
          </form>
        </section>

        {/* ✅ Featured Jobs (Default) */}
        {jobs.length === 0 && !loading && (
          <section className="text-center py-20">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">
              Featured Jobs
            </h2>
            <p className="text-gray-500 mb-6">
              Discover top opportunities tailored for professionals like you.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto px-6">
              <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition-all">
                <h3 className="font-semibold text-lg mb-2">
                  Frontend Developer
                </h3>
                <p className="text-gray-500">TechCorp • Remote</p>
                <button className="mt-3 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-md">
                  View Details
                </button>
              </div>

              <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition-all">
                <h3 className="font-semibold text-lg mb-2">
                  Backend Developer
                </h3>
                <p className="text-gray-500">InnovateX • Bengaluru</p>
                <button className="mt-3 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-md">
                  View Details
                </button>
              </div>

              <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition-all">
                <h3 className="font-semibold text-lg mb-2">UI/UX Designer</h3>
                <p className="text-gray-500">DesignHub • Noida</p>
                <button className="mt-3 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-md">
                  View Details
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ✅ Search Results */}
        <section className="max-w-5xl mx-auto px-6 py-10">
          {loading && (
            <p className="text-center text-gray-500 text-lg">
              Searching jobs...
            </p>
          )}

          {!loading && jobs.length > 0 && (
            <>
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                Available Jobs
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {jobs.map((job) => (
                  <div
                    key={job._id}
                    className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition-all"
                  >
                    <h3 className="font-semibold text-lg mb-2">{job.title}</h3>
                    <p className="text-gray-600 mb-1">{job.company}</p>
                    <p className="text-gray-500 mb-3">{job.location}</p>
                    <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                      {job.description}
                    </p>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-all">
                      Apply Now
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
