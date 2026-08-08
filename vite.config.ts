import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this project from a subpath, not the domain root:
  // https://kriith.github.io/Multi-Sport-Events-Analytics-Dashboard/
  // Every built asset URL needs that subpath baked in, or the deployed
  // site will 404 on its own JS/CSS. Locally (`npm run dev`) this has no
  // effect — the dev server still runs at the root.
  base: '/Multi-Sport-Events-Analytics-Dashboard/',
})
