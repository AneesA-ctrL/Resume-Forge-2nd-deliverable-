import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Vite config: dev server proxies /api calls to the Express backend (port 4000)
export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
