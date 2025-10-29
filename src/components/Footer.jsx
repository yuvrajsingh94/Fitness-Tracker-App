import React from "react";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 dark:border-slate-700">
      <div className="container py-6 text-sm text-slate-600 dark:text-slate-300 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>
          © {new Date().getFullYear()} <span className="font-semibold">FitTrack</span>. Built with React & Tailwind.
        </p>
        <p className="italic">“Small steps, every day.”</p>
      </div>
    </footer>
  );
}


