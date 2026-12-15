import { useCallback, useState } from "react";
import { CommandPalette, usePaletteShortcut } from "./components/CommandPalette";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { useTheme } from "./hooks/useTheme";
import { About } from "./sections/About";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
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
      <Nav theme={theme} onToggleTheme={toggle} onOpenPalette={openPalette} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Research />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onToggleTheme={toggle} />
    </>
  );
}
