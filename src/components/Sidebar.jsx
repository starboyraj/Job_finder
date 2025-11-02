import React from "react";

export default function Sidebar() {
  return (
    <div className="sticky top-6 space-y-4">
      <div className="bg-white p-5 rounded-2xl shadow-sm">
        <h4 className="font-medium">Top Companies Hiring</h4>
        <ul className="mt-3 space-y-2 text-sm text-gray-600">
          <li>Nimbus Labs — Frontend</li>
          <li>Aurora Systems — Backend</li>
          <li>PixelCraft — Design</li>
        </ul>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm">
        <h4 className="font-medium">Career Tips</h4>
        <ol className="mt-2 text-sm text-gray-600 list-decimal list-inside space-y-2">
          <li>Customize your resume for each role.</li>
          <li>Add a portfolio link.</li>
          <li>Prepare 3–5 projects for interviews.</li>
        </ol>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm text-center">
        <p className="text-sm text-gray-600">Need resume feedback?</p>
        <button className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-lg">
          Get Review
        </button>
      </div>
    </div>
  );
}
