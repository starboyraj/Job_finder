import React from "react";

export default function SearchPanel({
  query,
  setQuery,
  location,
  setLocation,
  type,
  setType,
  onSearch,
}) {
  return (
    <aside className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="text-lg font-medium mb-4">Search Jobs</h2>
      <div className="space-y-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Title, company, or skill (e.g. React)"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
        <div className="flex gap-2">
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 p-3 border rounded-lg"
          >
            <option>Anywhere</option>
            <option>Bengaluru</option>
            <option>Delhi</option>
            <option>Remote</option>
          </select>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-32 p-3 border rounded-lg"
          >
            <option>All</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
          </select>
        </div>
        <button
          onClick={onSearch}
          className="w-full p-3 rounded-lg bg-indigo-600 text-white"
        >
          Search
        </button>
      </div>
    </aside>
  );
}
