import { useCallback, useState } from "react";
import { CommandPalette, usePaletteShortcut } from "./components/CommandPalette";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { useTheme } from "./hooks/useTheme";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { GitHubSection } from "./sections/GitHub";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Research } from "./sections/Research";
import { Skills } from "./sections/Skills";

export default function App() {
  const { theme, toggle } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  usePaletteShortcut(setPaletteOpen);
  const openPalette = useCallback(() => setPaletteOpen(true), []);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-full bg-fg px-4 py-2 text-sm text-bg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggle} onOpenPalette={openPalette} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <Research />
        <Projects />
        <Skills />
        <Education />
        <GitHubSection />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onToggleTheme={toggle} />
    </>
  );
}
