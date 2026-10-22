import { defineConfig } from 'vite';

export default defineConfig({
  // Rutas relativas fundamentales para servidores Apache/Nginx universitarios en subdirectorios
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
    // Asegurar compatibilidad y mínimo tamaño
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
