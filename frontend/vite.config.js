import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8080', // usa 127.0.0.1 para evitar el problema de IPv6
        changeOrigin: true,
      },
    },
  },
})