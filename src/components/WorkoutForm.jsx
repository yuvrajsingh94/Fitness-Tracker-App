import React, { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function WorkoutForm({ onAdd }) {
  const [exercise, setExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");

  const validate = () => {
    if (!exercise.trim()) return "Please enter an exercise name.";
    const nSets = Number(sets);
    const nReps = Number(reps);
    const nWeight = Number(weight);
    if (!Number.isFinite(nSets) || nSets <= 0) return "Sets must be a positive number.";
    if (!Number.isFinite(nReps) || nReps <= 0) return "Reps must be a positive number.";
    if (!Number.isFinite(nWeight) || nWeight <= 0) return "Weight must be a positive number.";
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    const newWorkout = {
      id: Date.now(),
      date: Date.now(),
      exercise: exercise.trim(),
      sets: Number(sets),
      reps: Number(reps),
      weight: Number(weight),
    };

    onAdd(newWorkout);
    toast.success("Workout added!");
    setExercise("");
    setSets("");
    setReps("");
    setWeight("");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Exercise Name</label>
        <input
          className="w-full rounded-lg border border-slate-200 dark:border-slate-600 px-3 py-2 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={exercise}
          onChange={(e) => setExercise(e.target.value)}
          placeholder="e.g. Bench Press"
        />
      </div>

      <div className="flex gap-3">
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Sets</label>
          <input
            type="number"
            min="1"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-600 px-3 py-2 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={sets}
            onChange={(e) => setSets(e.target.value)}
            placeholder="3"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Reps</label>
          <input
            type="number"
            min="1"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-600 px-3 py-2 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            placeholder="12"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Weight (kg)</label>
        <input
          type="number"
          min="1"
          className="w-full rounded-lg border border-slate-200 dark:border-slate-600 px-3 py-2 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="40"
        />
      </div>

      <div className="flex gap-3">
        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
          Add Workout
        </button>
        <button
          type="button"
          onClick={() => {
            setExercise("");
            setSets("");
            setReps("");
            setWeight("");
          }}
          className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          Reset
        </button>
      </div>
    </motion.form>
  );
}


