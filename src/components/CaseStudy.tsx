import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "../data/profile";
import { GitHubIcon } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";

type Props = { project: Project | null; onClose: () => void };

/** Expanded case study in a native modal dialog (focus trap and Escape handled by the browser). */
export function CaseStudy({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!project && d.open) d.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="case-title"
      className="case-dialog m-0 ml-auto h-[100dvh] max-h-none w-full max-w-2xl overflow-y-auto border-l border-line bg-bg p-0 text-fg backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      {project && (
        <article className="min-h-full">
          <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/90 px-6 py-4 backdrop-blur sm:px-8">
            <p className="eyebrow">Case study</p>
            <button
              type="button"
              onClick={onClose}
              className="grid h-9 w-9 place-items-center rounded-full border border-line hover:border-fg/40"
              aria-label="Close case study"
              autoFocus
            >
              <X size={16} />
            </button>
          </header>
          <div className="px-6 py-8 sm:px-8">
            <p className="eyebrow">
              {project.context} · {project.period}
            </p>
            <h2 id="case-title" className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
              {project.title}
            </h2>
            <div className="mt-8 aspect-[2/1] rounded-xl border border-line bg-surface/50 p-4">
              <ProjectVisual kind={project.visual} active />
            </div>
            <p className="mt-2 font-mono text-[10.5px] text-muted">{project.inProgress ? "Illustration of the planned design, not a product screenshot." : "Illustration of how the system works, not a product screenshot."}</p>

            <h3 className="eyebrow mt-10">The problem</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-fg/85">{project.problem}</p>

            <h3 className="eyebrow mt-10">{project.inProgress ? "Built so far" : "What I built"}</h3>
            <ol className="mt-4 space-y-4">
              {project.approach.map((a, i) => (
                <li key={a} className="grid grid-cols-[2rem_1fr] text-[15px] leading-relaxed text-fg/85">
                  <span className="font-mono text-[12px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {a}
                </li>
              ))}
            </ol>

            <h3 className="eyebrow mt-10">{project.inProgress ? "Status" : "Outcome"}</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {project.outcome.map((o) => (
                <li key={o} className="py-3 text-[15px]">
                  {o}
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-10">Stack</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              {project.repo ? (
                <a href={project.repo} target="_blank" rel="noopener" className="btn-solid">
                  <GitHubIcon size={14} /> View source <ArrowUpRight size={14} />
                </a>
              ) : (
                <p className="text-sm text-muted">Source isn't public: this was built as part of my work at {project.context}.</p>
              )}
            </div>
          </div>
        </article>
      )}
    </dialog>
  );
}
