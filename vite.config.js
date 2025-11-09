import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ✅ Vite configuration for React
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // optional: change if needed
    open: true, // auto open in browser
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
