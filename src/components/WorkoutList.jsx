import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export default function WorkoutList({ workouts, onDelete }) {
  const handleDelete = (id) => {
    onDelete(id);
    toast.success("Deleted successfully");
  };

  return (
    <div>
      {workouts.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-300">No workouts yet. Add one!</p>
      ) : (
        <ul className="space-y-3">
          <AnimatePresence initial={false}>
            {workouts.map((w) => (
              <motion.li
                key={w.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="border rounded-xl p-4 flex justify-between items-center bg-white dark:bg-slate-700 shadow-sm"
              >
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">{w.exercise}</p>
                  <p className="text-sm text-gray-500 dark:text-slate-200">
                    {w.sets} sets × {w.reps} reps — {w.weight} kg
                  </p>
                  <p className="text-xs text-gray-400 dark:text-slate-300 mt-1">
                    {new Date(w.date || w.id).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDelete(w.id)}
                    className="text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}


