import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Hero from "../components/Hero";

function Home() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <Hero />
      <motion.div className="bg-white/70 dark:bg-slate-800/60 backdrop-blur rounded-2xl p-6 shadow-md border border-slate-200 dark:border-slate-700" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Get started</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Add your first workout or review your last sessions.</p>
        <div className="mt-4 flex gap-4">
          <Link to="/add" className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition-colors">Add Workout</Link>
          <Link to="/progress" className="border px-4 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">View Progress</Link>
        </div>
      </motion.div>
    </div>
  );
}

export default Home;
