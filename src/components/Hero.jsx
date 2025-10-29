import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative overflow-hidden rounded-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500" />
      <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 0, transparent 40%), radial-gradient(circle at 80% 0%, white 0, transparent 35%)" }} />
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="relative p-8 sm:p-10 text-white">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Level up your training</h2>
        <p className="mt-2 text-white/90 max-w-prose">Track workouts, visualize progress, and stay consistent with a clean, fast dashboard.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/add" className="bg-white text-slate-900 font-semibold px-4 py-2 rounded-lg hover:bg-white/90">Add Workout</Link>
          <Link to="/progress" className="bg-white/10 backdrop-blur px-4 py-2 rounded-lg border border-white/20 hover:bg-white/15">View Progress</Link>
        </div>
      </motion.div>
    </div>
  );
}



