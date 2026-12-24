import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import seo from './seo/plugin.js'

const page = (p) => fileURLToPath(new URL(p, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  // Local dev: forward /api to the reviews API in /backend (npm run dev there, port 4000).
  server: {
    proxy: { "/api": "http://localhost:4000" },
  },
  // One HTML file per page, so every URL (and a refresh on it) is served directly by static hosting,
  // and each page carries its own <title>, meta tags and content in the HTML (see seo/).
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        about: page('./about/index.html'),
        projects: page('./projects/index.html'),
        services: page('./services/index.html'),
        experience: page('./experience/index.html'),
        contact: page('./contact/index.html'),
        probusinesscloud: page('./work/probusinesscloud/index.html'),
      },
    },
  },
})
