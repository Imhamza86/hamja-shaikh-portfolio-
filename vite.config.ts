import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project-site path for this exact repository name.
  base: '/hamja-shaikh-portfolio-/',
})
