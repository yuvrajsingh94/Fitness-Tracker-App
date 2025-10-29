import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { motion } from "framer-motion";

function Navbar() {
  const { dark, toggle } = useContext(ThemeContext);

  const linkClass = ({ isActive }) =>
    `relative px-2 py-1 transition-colors ${
      isActive
        ? "text-indigo-600 dark:text-indigo-300 font-semibold"
        : "text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-300"
    }`;

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/60 backdrop-blur supports-[backdrop-filter]:bg-white/70 supports-[backdrop-filter]:dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
      <div className="container px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="text-2xl">🏋️‍♂️</span>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">FitTrack</h1>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex gap-2">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/add" className={linkClass}>Add Workout</NavLink>
            <NavLink to="/progress" className={linkClass}>Progress</NavLink>
          </div>

          <button
            onClick={toggle}
            className="rounded-full p-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-100 hover:opacity-90 transition"
            title="Toggle theme"
          >
            <motion.span
              key={dark ? "moon" : "sun"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {dark ? "🌙" : "☀️"}
            </motion.span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
