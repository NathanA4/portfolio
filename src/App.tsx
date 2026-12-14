import { Footer } from "./components/Footer";
import { ThemeToggle } from "./components/ThemeToggle";
import { useTheme } from "./hooks/useTheme";
import { About } from "./sections/About";
import { Education } from "./sections/Education";
import { profile } from "./data/profile";

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    <>
      <header className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8">
        <span className="text-sm tracking-tight">Natnael Kebere</span>
        <ThemeToggle theme={theme} onToggle={toggle} />
      </header>
      <main>
        <section className="mx-auto max-w-page px-5 pb-20 pt-16 sm:px-8">
          <h1 className="font-display text-6xl leading-none sm:text-7xl">
            Natnael <span className="italic text-muted">Kebere</span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-fg/80">{profile.tagline}</p>
        </section>
        <About />
        <Education />
      </main>
      <Footer />
    </>
  );
}
