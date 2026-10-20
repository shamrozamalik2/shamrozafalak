import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Local dev: forward /api to the reviews API in /backend (npm run dev there, port 4000).
  server: {
    proxy: { "/api": "http://localhost:4000" },
  },
})
