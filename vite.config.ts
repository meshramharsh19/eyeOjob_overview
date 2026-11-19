import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The marketing site is a static build. It never talks to the EyeOJob API
// directly — it only links out to the existing app (see src/config/site.ts).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        // Keep GSAP in its own long-cacheable chunk.
        manualChunks: {
          gsap: ['gsap', 'gsap/ScrollTrigger'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});
