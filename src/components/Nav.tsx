import { motion } from "motion/react";
import { Command } from "lucide-react";
import { useEffect, useState } from "react";
import { sections } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import type { Theme } from "../hooks/useTheme";
import { sectionHref } from "../lib/sectionLinks";
import { ThemeToggle } from "./ThemeToggle";

const ids = sections.map((s) => s.id);

type Props = { theme: Theme; onToggleTheme: () => void; onOpenPalette?: () => void };

export function Nav({ theme, onToggleTheme, onOpenPalette }: Props) {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300 ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 sm:px-8">
        <a href={sectionHref("top")} className="group flex items-center gap-2.5" aria-label="Natnael Kebere, back to top">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-fg/80 font-display text-[15px] italic transition-colors group-hover:bg-fg group-hover:text-bg">
            nk
          </span>
          <span className="hidden text-sm tracking-tight sm:inline">Natnael Kebere</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <li key={s.id} className="relative">
              <a
                href={sectionHref(s.id)}
                aria-current={active === s.id ? "location" : undefined}
                className={`relative block rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                  active === s.id ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {active === s.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-surface"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden h-9 items-center gap-2 rounded-full border border-line px-3 text-[12px] text-muted transition-colors hover:border-fg/40 hover:text-fg sm:flex"
              aria-label="Open command palette"
              aria-keyshortcuts="Control+K Meta+K"
            >
              <Command size={13} />
              <span className="font-mono">K</span>
            </button>
          )}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </nav>

    </header>
  );
}
