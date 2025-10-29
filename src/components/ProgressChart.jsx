import React, { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { getWeeklyData } from "../utils/data";
import { motion } from "framer-motion";

const ProgressChart = () => {
  const data = getWeeklyData();
  const totals = useMemo(() => {
    const total = data.reduce((a, d) => a + d.volume, 0);
    const best = data.reduce((bestSoFar, d) => (d.volume > (bestSoFar?.volume || 0) ? d : bestSoFar), null);
    return { total, best };
  }, [data]);

  return (
    <motion.div className="w-full max-w-2xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mt-10" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-2xl font-semibold mb-4 text-center text-gray-800 dark:text-gray-100">
        Weekly Progress 📈
      </h2>
      {data.every((d) => d.volume === 0) ? (
        <p className="text-center text-gray-500">No workouts yet — add some to see progress!</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
            <XAxis dataKey="day" stroke="#8884d8" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="volume" stroke="#6366f1" strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      )}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-300">Total Volume</p>
          <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">{totals.total} kg·reps</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-300">Best Day</p>
          <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">{totals.best ? `${totals.best.day} (${totals.best.volume})` : "—"}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProgressChart;

