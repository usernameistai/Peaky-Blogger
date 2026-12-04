import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss()
  ],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true
      },
      // "/current-user": {
      //   target: "http://localhost:5000",
      //   changeOrigin: true
      // },
      // "/logout": {
      //   target: "http://localhost:5000",
      //   changeOrigin: true
      // },
    },
  },
});
