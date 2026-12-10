import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
const page = (p) => fileURLToPath(new URL(p, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Local dev: forward /api to the reviews API in /backend (npm run dev there, port 4000).
  server: {
    proxy: { "/api": "http://localhost:4000" },
  },
  // Two HTML pages: the portfolio, and the ProBusinessCloud case study at /work/probusinesscloud/.
  // Each gets its own <title> and meta tags, so search engines read them without running JavaScript.
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        probusinesscloud: page('./work/probusinesscloud/index.html'),
      },
    },
  },
});
