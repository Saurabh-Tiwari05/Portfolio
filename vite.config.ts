import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    target: "es2020",
    cssCodeSplit: true,

    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ["gsap", "@gsap/react"],
          motion: ["framer-motion"],
        },
      },
    },

    chunkSizeWarningLimit: 600,
  },

  server: {
    host: "127.0.0.1",
    port: 5173,
    open: true,
  },
});
