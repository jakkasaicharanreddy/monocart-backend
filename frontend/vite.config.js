import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/MONOSTORE/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'https://monocart.onrender.com'
    }
  }
})
