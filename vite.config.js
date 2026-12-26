import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import apiLocal from './api-local.js'
import seo from './seo.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), seo(), apiLocal()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
})
