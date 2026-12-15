import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// Clean URLs like /portfolio/research: GitHub Pages serves research.html for /research,
// so each section gets a copy of the page that scrolls to it on load.
const SECTIONS = ["about", "experience", "research", "projects", "skills", "education", "github", "contact"];

function sectionPages(): Plugin {
  return {
    name: "section-pages",
    apply: "build",
    enforce: "post",
    generateBundle(_, bundle) {
      const page = bundle["index.html"];
      if (!page || page.type !== "asset") return;
      for (const id of SECTIONS) this.emitFile({ type: "asset", fileName: `${id}.html`, source: page.source });
    },
  };
}

// Served from https://nathana4.github.io/portfolio/
export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), sectionPages()],
  build: { target: "es2021", cssCodeSplit: true },
});
