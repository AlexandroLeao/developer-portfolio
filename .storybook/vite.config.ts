import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Keep the production CSS compiler; do not inherit the jsdom Vitest config.
export default defineConfig({
  appType: 'mpa',
  publicDir: false,
  plugins: [tailwindcss()],
})
