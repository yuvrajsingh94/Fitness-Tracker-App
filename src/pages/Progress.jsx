import React, { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";

function Progress() {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({ total: 0, bestDay: null });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("workouts")) || [];

    // Group by day (yyyy-mm-dd)
    const grouped = {};

    stored.forEach((w) => {
      const d = new Date(w.id);
      const day = d.toISOString().slice(0, 10); // 2025-10-29
      const volume = w.sets * w.reps * w.weight;
      grouped[day] = (grouped[day] || 0) + volume;
    });

    // convert to array & sort by date ascending (last 7 days)
    const arr = Object.keys(grouped)
      .map((day) => ({ date: day, totalVolume: grouped[day] }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    // optional: keep last 7 days (if many)
    const last7 = arr.slice(-7);

    setData(last7);
    const total = last7.reduce((a, d) => a + d.totalVolume, 0);
    const best = last7.reduce((bestSoFar, d) => (d.totalVolume > (bestSoFar?.totalVolume || 0) ? d : bestSoFar), null);
    setStats({ total, bestDay: best });
  }, []);

  return (
    <div className="container mx-auto p-6">
      <motion.div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-4">Progress</h2>

        {data.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-300">No workouts yet. Add some to view progress.</p>
        ) : (
          <>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="totalVolume" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 grid sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
              <p className="text-sm text-slate-500 dark:text-slate-300">Days Shown</p>
              <p className="text-xl font-semibold text-slate-800 dark:text-slate-100">{data.length}</p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
              <p className="text-sm text-slate-500 dark:text-slate-300">Total Volume</p>
              <p className="text-xl font-semibold text-slate-800 dark:text-slate-100">{stats.total} kg·reps</p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
              <p className="text-sm text-slate-500 dark:text-slate-300">Best Day</p>
              <p className="text-xl font-semibold text-slate-800 dark:text-slate-100">{stats.bestDay ? `${stats.bestDay.date} (${stats.bestDay.totalVolume})` : "—"}</p>
            </div>
          </div>
          </>
        )}
      </motion.div>
    </div>
  );
}

export default Progress;
