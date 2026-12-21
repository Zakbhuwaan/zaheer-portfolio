import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    license: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'motion',
              test: /node_modules\/(motion|framer-motion|motion-dom|motion-utils)\//,
              priority: 20,
            },
            { name: 'gsap', test: /node_modules\/gsap\//, priority: 20 },
            {
              name: 'primitives',
              test: /node_modules\/(@radix-ui|radix-ui)\//,
              priority: 20,
            },
            {
              name: 'react',
              test: /node_modules\/(react|react-dom|scheduler)\//,
              priority: 20,
            },
          ],
        },
      },
    },
  },
});
