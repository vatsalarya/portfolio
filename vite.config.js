import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset URLs relative, so the same build works on
// GitHub Pages (/portfolio/) and on the Cloud Foundry static buildpack (/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
