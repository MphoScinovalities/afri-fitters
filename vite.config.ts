import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('gsap')) return 'motion';
            if (id.includes('lucide-react')) return 'icons';
            return 'vendor';
          }
          if (id.includes('/components/admin/') || id.includes('\\components\\admin\\')) {
            return 'admin-erp';
          }
          if (
            id.includes('/components/catalogue/') ||
            id.includes('\\components\\catalogue\\') ||
            id.includes('catalogueData')
          ) {
            return 'catalogue';
          }
          if (id.includes('/components/quote/') || id.includes('\\components\\quote\\')) {
            return 'quote-wizard';
          }
        },
      },
    },
  },
});
