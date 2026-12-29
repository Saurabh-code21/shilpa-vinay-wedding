import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths work both at username.github.io/repo/ and on a custom domain.
  base: './',
  plugins: [react()],
  test: { environment: 'jsdom', setupFiles: './tests/setup.js' },
});
