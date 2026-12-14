import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://nathana4.github.io/portfolio/
export default defineConfig({
  base: "/portfolio/",
  plugins: [react()],
  build: { target: "es2021", cssCodeSplit: true },
});
