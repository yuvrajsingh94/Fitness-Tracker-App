import React from "react";

export default function ListControls({ query, setQuery, sort, setSort }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-4">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search exercise..."
        className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50"
      />
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="w-full sm:w-52 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50"
      >
        <option value="date-desc">Newest first</option>
        <option value="date-asc">Oldest first</option>
        <option value="volume-desc">Volume high → low</option>
        <option value="volume-asc">Volume low → high</option>
      </select>
    </div>
  );
}



