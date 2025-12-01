import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Usamos './' para que los enlaces a CSS/JS sean relativos y funcionen en cualquier carpeta
  base: './', 
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});