import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Dua halaman HTML: index (daftar + pencarian) dan detail
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        detail: resolve(import.meta.dirname, 'detail.html'),
      },
    },
  },
});
