import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { sharePreviews } from './sharePreviews';

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), sharePreviews()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
