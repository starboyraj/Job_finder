import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold shadow">
            JF
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">JobFinder</h1>
            <p className="text-sm text-gray-500">Professional jobs, curated for you</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className="text-gray-600 hover:text-indigo-600 transition font-medium"
          >
            Home
          </Link>
          <Link
            to="/jobs"
            className="text-gray-600 hover:text-indigo-600 transition font-medium"
          >
            Jobs
          </Link>
          <Link
            to="/companies"
            className="text-gray-600 hover:text-indigo-600 transition font-medium"
          >
            Companies
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition font-medium shadow-sm"
          >
            Login
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600 hover:text-indigo-600 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md border-t border-gray-100">
          <nav className="flex flex-col px-6 py-4 space-y-3">
            <Link
              to="/"
              className="text-gray-700 hover:text-indigo-600 transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/jobs"
              className="text-gray-700 hover:text-indigo-600 transition"
              onClick={() => setIsOpen(false)}
            >
              Jobs
            </Link>
            <Link
              to="/companies"
              className="text-gray-700 hover:text-indigo-600 transition"
              onClick={() => setIsOpen(false)}
            >
              Companies
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 text-center transition"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
