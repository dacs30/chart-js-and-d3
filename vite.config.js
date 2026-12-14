import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Deployed to GitHub Pages at https://dacs30.github.io/chart-js-and-d3/
  base: '/chart-js-and-d3/',
  plugins: [react()],
  // src/data/cars-sample.csv is imported as a URL and fetched with d3.csv
  assetsInclude: ['**/*.csv'],
  server: { port: 3000 },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
