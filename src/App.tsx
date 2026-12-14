import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { useTheme } from "./hooks/useTheme";
import { About } from "./sections/About";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    <>
      <Nav theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
      </main>
      <Footer />
    </>
  );
}
