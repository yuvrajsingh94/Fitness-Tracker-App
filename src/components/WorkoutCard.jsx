import React from "react";

export default function WorkoutCard({ w, onDelete }) {
  return (
    <li className="border rounded-xl p-4 flex justify-between items-center bg-white dark:bg-slate-700 shadow-sm">
      <div>
        <p className="font-semibold text-slate-800 dark:text-slate-100">{w.exercise}</p>
        <p className="text-sm text-gray-500 dark:text-slate-200">
          {w.sets} sets × {w.reps} reps — {w.weight} kg
        </p>
        <p className="text-xs text-gray-400 dark:text-slate-300 mt-1">{new Date(w.id).toLocaleString()}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <button
          onClick={() => onDelete(w.id)}
          className="text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg text-sm"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
