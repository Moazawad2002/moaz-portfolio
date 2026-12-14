import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  root: path.resolve(__dirname, 'app-src'),
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: path.resolve(__dirname),
    emptyOutDir: false,
    assetsDir: 'portfolio-assets',
    rollupOptions: {
      input: path.resolve(__dirname, 'app-src/index.html'),
    },
  },
  server: {
    port: 4173,
    fs: {
      allow: [path.resolve(__dirname)],
    },
  },
});
