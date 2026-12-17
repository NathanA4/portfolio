import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BookOpen, Mail, CornerDownLeft, Download, FileText, Hash, Moon, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ElementType } from "react";
import { profile, publications, sections } from "../data/profile";
import { RESUME_PDF } from "../lib/paths";
import { goToSection } from "../lib/sectionLinks";
import { GitHubIcon, LinkedInIcon } from "./Icons";

type Cmd = {
  id: string;
  label: string;
  group: "Go to" | "Actions" | "Links";
  icon: ElementType;
  hint?: string;
  run: () => void;
};

type Props = { open: boolean; onClose: () => void; onToggleTheme: () => void };

const openUrl = (url: string) => window.open(url, "_blank", "noopener");

export function CommandPalette({ open, onClose, onToggleTheme }: Props) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const commands = useMemo<Cmd[]>(() => {
    const paper = publications[0];
    const list: Cmd[] = [
      ...sections.map((s) => ({
        id: `go-${s.id}`,
        label: s.label,
        group: "Go to" as const,
        icon: Hash,
        run: () => goToSection(s.id),
      })),
      { id: "resume", label: "Open resume", group: "Actions", icon: FileText, hint: "PDF", run: () => openUrl(RESUME_PDF) },
      {
        id: "resume-dl",
        label: "Download resume",
        group: "Actions",
        icon: Download,
        run: () => {
          const a = document.createElement("a");
          a.href = RESUME_PDF;
          a.download = "Natnael_Kebere_Resume.pdf";
          a.click();
        },
      },
      { id: "theme", label: "Toggle light / dark", group: "Actions", icon: Moon, run: onToggleTheme },
      { id: "email", label: `Email ${profile.links.email}`, group: "Links", icon: Mail, run: () => (window.location.href = `mailto:${profile.links.email}`) },
      { id: "paper", label: "Read the paper on MDPI", group: "Links", icon: BookOpen, run: () => openUrl(paper.url!) },
      { id: "github", label: "GitHub profile", group: "Links", icon: GitHubIcon, run: () => openUrl(profile.links.github) },
      { id: "linkedin", label: "LinkedIn profile", group: "Links", icon: LinkedInIcon, run: () => openUrl(profile.links.linkedin) },
    ];
    return list;
  }, [onToggleTheme]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const run = (c: Cmd) => {
    onClose();
    // Let the dialog close before scrolling or opening a tab.
    setTimeout(c.run, 60);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[index]) {
      e.preventDefault();
      run(results[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the palette
    }
  };

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
              onKeyDown={onKeyDown}
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <Search size={16} className="shrink-0 text-muted" aria-hidden="true" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to a section or run an action…"
                  className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="palette-list"
                  aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
                  aria-autocomplete="list"
                />
                <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">esc</kbd>
              </div>
              <ul ref={listRef} id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
                {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches</li>}
                {results.map((c, i) => {
                  const header = c.group !== lastGroup ? c.group : null;
                  lastGroup = c.group;
                  const Icon = c.icon;
                  return (
                    <li key={c.id} role="presentation">
                      {header && <p className="eyebrow px-3 pb-1.5 pt-3">{header}</p>}
                      <div
                        id={`cmd-${c.id}`}
                        role="option"
                        aria-selected={i === index}
                        data-index={i}
                        onMouseMove={() => setIndex(i)}
                        onClick={() => run(c)}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] ${
                          i === index ? "bg-surface text-fg" : "text-fg/80"
                        }`}
                      >
                        <Icon size={15} className="shrink-0 text-muted" />
                        <span className="flex-1">{c.label}</span>
                        {c.group === "Links" && <ArrowUpRight size={13} className="text-muted" />}
                        {c.hint && <span className="font-mono text-[10px] text-muted">{c.hint}</span>}
                        {i === index && <CornerDownLeft size={13} className="text-muted" aria-hidden="true" />}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-muted">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span className="ml-auto">Ctrl / ⌘ K</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Global Ctrl/⌘+K shortcut. */
export function usePaletteShortcut(setOpen: (fn: (o: boolean) => boolean) => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);
}
