import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 5175, open: true },
  build: { outDir: "dist", sourcemap: false },
  define: {
    "process.env.VITE_CLAUDE_API_KEY": JSON.stringify(process.env.VITE_CLAUDE_API_KEY || ""),
  },
});
