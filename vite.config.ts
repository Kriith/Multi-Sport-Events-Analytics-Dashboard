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
  build: {
    rollupOptions: {
      output: {
        // Route-level code splitting (see src/router.tsx) already keeps
        // recharts out of the initial bundle. This further separates the
        // rarely-changing vendor libraries into their own chunk so browsers
        // can cache them independently of app code between deploys.
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('recharts') || id.includes('d3-')) return 'vendor-charts';
            if (id.includes('react-router') || id.includes('/react/') || id.includes('react-dom')) return 'vendor-react';
          }
        },
      },
    },
  },
})
