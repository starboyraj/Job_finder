import React from "react";

export default function JobCard({ job, onApply }) {
  return (
    <article className="bg-white p-5 rounded-2xl shadow-sm flex items-center justify-between">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center font-semibold">
          {job.company[0]}
        </div>
        <div>
          <h3 className="text-lg font-medium">{job.title}</h3>
          <p className="text-sm text-gray-500">
            {job.company} • {job.location}
          </p>
          <div className="mt-2 flex gap-2 flex-wrap">
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs border px-2 py-1 rounded-full text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium">{job.salary}</p>
        <p className="text-sm text-gray-500">{job.type}</p>
        <p className="text-sm text-gray-400 mt-2">{job.posted}</p>
        <div className="mt-3 flex gap-2 justify-end">
          <button className="px-4 py-2 border rounded-lg">Save</button>
          <button
            onClick={() => onApply(job)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
          >
            Apply
          </button>
        </div>
      </div>
    </article>
  );
}
