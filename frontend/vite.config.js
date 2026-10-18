import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Бэкенд (FastAPI) не отдаёт фронтенд в dev-режиме — прокси нужен,
// чтобы npm run dev мог ходить за /api на локальный бэкенд.
// Поменяй target, если бэкенд поднят на другом порту.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
});
