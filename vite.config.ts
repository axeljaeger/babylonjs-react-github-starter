import react from '@vitejs/plugin-react';
import Sonda from 'sonda/vite';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    mode === 'analyze' &&
      Sonda({
        outputDir: 'dist',
        filename: 'bundle-report',
        format: ['html', 'json'],
        open: false,
        gzip: true,
      }),
  ],
  // Relative paths work for any repository name on GitHub Pages
  base: './',
  build: {
    // Sonda needs source maps, the published build does not include them
    sourcemap: mode === 'analyze',
  },
}));
