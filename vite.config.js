import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/My-Academy/' : '/',
  plugins: [react()],
  server: { port: 3000 },
}));
