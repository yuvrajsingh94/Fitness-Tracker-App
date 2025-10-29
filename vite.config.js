import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Set base to your repo name when deploying to GitHub Pages, e.g. "/FitTrack".
  // You can override with env: VITE_BASE=/your-repo
  const base = process.env.VITE_BASE || '/';
  return {
    base,
    plugins: [react(), tailwindcss()],
  };
});
