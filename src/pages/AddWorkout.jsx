import React, { useEffect, useMemo, useRef, useState } from "react";
import WorkoutForm from "../components/WorkoutForm";
import WorkoutList from "../components/WorkoutList";
import { motion } from "framer-motion";
import ListControls from "../components/ListControls";
import { toast } from "sonner";

function AddWorkout() {
  const [workouts, setWorkouts] = useState([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("date-desc");
  const formRef = useRef(null);

  // load
  useEffect(() => {
    const saved = localStorage.getItem("workouts");
    if (saved) setWorkouts(JSON.parse(saved));
  }, []);

  // save
  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (newWorkout) => {
    setWorkouts((prev) => [newWorkout, ...prev]);
  };

  const deleteWorkout = (id) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  };

  const totalWorkouts = workouts.length;
  const totalVolume = workouts.reduce((acc, w) => acc + (w.sets * w.reps * w.weight), 0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = q ? workouts.filter(w => w.exercise.toLowerCase().includes(q)) : [...workouts];
    const volume = (w) => w.sets * w.reps * w.weight;
    switch (sort) {
      case "date-asc": list.sort((a,b)=> (a.date||a.id)-(b.date||b.id)); break;
      case "volume-desc": list.sort((a,b)=> volume(b)-volume(a)); break;
      case "volume-asc": list.sort((a,b)=> volume(a)-volume(b)); break;
      default: list.sort((a,b)=> (b.date||b.id)-(a.date||a.id));
    }
    return list;
  }, [workouts, query, sort]);

  return (
    <div className="container mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div ref={formRef} className="bg-white/80 dark:bg-slate-800/70 backdrop-blur p-6 rounded-2xl shadow border border-slate-200 dark:border-slate-700" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-4">Add Workout</h3>
          <WorkoutForm onAdd={addWorkout} />
          <div className="mt-6 text-sm text-slate-600 dark:text-slate-300">
            <p>Total workouts: <span className="font-semibold">{totalWorkouts}</span></p>
            <p>Total volume: <span className="font-semibold">{totalVolume}</span> kg·reps</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => { localStorage.setItem("workouts", JSON.stringify(workouts)); toast.success("Saved"); }}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700"
            >Save</button>
            <button
              onClick={() => {
                const blob = new Blob([JSON.stringify(workouts, null, 2)], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url; a.download = "fittrack-workouts.json"; a.click(); URL.revokeObjectURL(url);
              }}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700"
            >Export</button>
            <label className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer">
              Import
              <input type="file" accept="application/json" className="hidden" onChange={(e)=>{
                const file = e.target.files?.[0]; if(!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  try { const data = JSON.parse(reader.result); if(Array.isArray(data)) { setWorkouts(data); toast.success("Imported"); }
                    else toast.error("Invalid file"); } catch { toast.error("Invalid JSON"); }
                };
                reader.readAsText(file);
              }} />
            </label>
            <button
              onClick={() => { if(confirm("Clear all workouts?")) { setWorkouts([]); toast.success("Cleared"); } }}
              className="px-3 py-2 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 dark:border-red-600/40 dark:hover:bg-red-600/10"
            >Clear All</button>
          </div>
        </motion.div>

        <motion.div className="bg-white/80 dark:bg-slate-800/70 backdrop-blur p-6 rounded-2xl shadow border border-slate-200 dark:border-slate-700" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-4">Your Workouts</h3>
          <ListControls query={query} setQuery={setQuery} sort={sort} setSort={setSort} />
          <WorkoutList workouts={filtered} onDelete={deleteWorkout} />
        </motion.div>
      </div>

      <button
        onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
        className="fixed bottom-5 right-5 sm:hidden rounded-full bg-indigo-600 text-white shadow-lg w-12 h-12 grid place-content-center text-2xl"
        aria-label="Quick add"
      >+
      </button>
    </div>
  );
}

export default AddWorkout;
