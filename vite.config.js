import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['@mui/icons-material', '@mui/material', '@emotion/styled'],
  },
  server: {
    proxy: {
      '/api': 'http://sprawozdania.docker',  // proxy do Symfony w dev
    },
  },
})
