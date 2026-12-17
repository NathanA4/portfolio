import { AnimatePresence, motion } from "motion/react";
import { Command, FileText, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { sections } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import type { Theme } from "../hooks/useTheme";
import { RESUME_PDF } from "../lib/paths";
import { sectionHref } from "../lib/sectionLinks";
import { ThemeToggle } from "./ThemeToggle";

const ids = sections.map((s) => s.id);

type Props = { theme: Theme; onToggleTheme: () => void; onOpenPalette?: () => void };

export function Nav({ theme, onToggleTheme, onOpenPalette }: Props) {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 sm:px-8">
        <a href={sectionHref("top")} className="group flex items-center gap-2.5" aria-label="Natnael Kebere, back to top">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-fg/80 font-display text-[15px] italic transition-colors group-hover:bg-fg group-hover:text-bg">
            nk
          </span>
          <span className="hidden text-sm tracking-tight sm:inline">Natnael Kebere</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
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
          <a href={RESUME_PDF} target="_blank" rel="noopener" className="btn-solid hidden h-9 sm:inline-flex">
            <FileText size={14} /> Resume
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
          >
            <ul className="mx-auto max-w-page px-5 py-6 sm:px-8">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.1 }}
                >
                  <a
                    href={sectionHref(s.id)}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line py-3.5 font-display text-3xl"
                  >
                    <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {s.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-6">
                <a href={RESUME_PDF} target="_blank" rel="noopener" className="btn-solid">
                  <FileText size={14} /> Resume (PDF)
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
