import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { projectPages } from './scripts/projectPages.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), projectPages()],
  server: {
    allowedHosts: true,
  },
  build: {
    rolldownOptions: {
      output: {
        // Vendor code changes rarely, so keep it in its own long-cached chunks.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/ },
          ],
        },
      },
    },
  },
})
