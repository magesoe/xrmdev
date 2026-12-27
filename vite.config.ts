import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { sharePreviews } from './sharePreviews';
import { subdomains } from './subdomains';

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [
    react(),
    subdomains(),
    sharePreviews(),
    {
      name: 'cloudflare-web-analytics',
      apply: 'build',
      transformIndexHtml(html) {
        return html.replace('</body>', `  <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"ecc5527cff1e414589673cd4af05a9f7"}'></script>
  </body>`);
      },
    },
  ],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
