import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages project site: set VITE_BASE_URL=/your-repo-name/ when building (see README).
// Local dev: unset → base stays "/".
const base = process.env.VITE_BASE_URL ?? '/'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base,
})
