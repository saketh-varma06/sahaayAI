import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Relative base so the build works on GitHub Pages project sites
// (https://saketh-varma06.github.io/sahaayAI/) and local preview alike.
export default defineConfig({
  plugins: [react()],
  base: './',
})
