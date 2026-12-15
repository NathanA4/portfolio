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
  return (
    <>
      <Nav theme={theme} onToggleTheme={toggle} />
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
    </>
  );
}
