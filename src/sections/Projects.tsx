import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { CaseStudy } from "../components/CaseStudy";
import { GitHubIcon } from "../components/Icons";
import { PaymentDemo } from "../components/PaymentDemo";
import { ProjectVisual } from "../components/ProjectVisual";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { projects, type Project } from "../data/profile";

export function Projects() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const [open, setOpen] = useState<Project | null>(null);
  const active = projects.find((p) => p.id === activeId)!;

  return (
    <Section
      id="projects"
      index="04"
      title="Selected projects"
      intro="Four projects across payments, computer vision, and full-stack web development. Open any of them for the full case study."
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <ol className="border-t border-line">
          {projects.map((p, i) => {
            const isActive = p.id === activeId;
            return (
              <li key={p.id} id={`project-${p.id}`} className="border-b border-line">
                <Reveal delay={i * 0.05}>
                  <div
                    className="group relative py-6 sm:py-7"
                    onMouseEnter={() => setActiveId(p.id)}
                    onFocus={() => setActiveId(p.id)}
                  >
                    <div className="flex items-baseline gap-5">
                      <span className={`font-mono text-[12px] transition-colors ${isActive ? "text-accent" : "text-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-[1.9rem] leading-tight sm:text-[2.2rem]">
                          <button
                            type="button"
                            onClick={() => setOpen(p)}
                            className="text-left transition-colors after:absolute after:inset-0 after:content-[''] hover:text-accent focus-visible:text-accent"
                            aria-haspopup="dialog"
                          >
                            {p.title}
                          </button>
                        </h3>
                        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{p.blurb}</p>

                        <div className="mt-5 aspect-[2/1] rounded-xl border border-line bg-surface/50 p-3 lg:hidden">
                          <ProjectVisual kind={p.visual} active />
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                            {p.stack.map((s) => (
                              <li key={s} className="chip">{s}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="relative z-10 mt-4 flex items-center gap-4 text-[13px]">
                          <span className="inline-flex items-center gap-1.5 text-fg/80 transition-colors group-hover:text-accent">
                            Read case study
                            <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                          </span>
                          {p.repo && (
                            <a
                              href={p.repo}
                              target="_blank"
                              rel="noopener"
                              className="link-underline inline-flex items-center gap-1.5 text-muted hover:text-fg"
                              aria-label={`${p.title} source code on GitHub`}
                            >
                              <GitHubIcon size={13} /> Source <ArrowUpRight size={12} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-28">
            <div className="grid aspect-[16/10] place-items-center overflow-hidden rounded-2xl border border-line bg-surface/50 p-5">
              <div key={active.id} className="w-full animate-[fade-in_0.4s_ease-out]">
                <ProjectVisual kind={active.visual} active />
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-[13px]">
              <div>
                <dt className="eyebrow">Context</dt>
                <dd className="mt-1">{active.context}</dd>
              </div>
              <div>
                <dt className="eyebrow">When</dt>
                <dd className="mt-1">{active.period}</dd>
              </div>
              <div className="col-span-2">
                <dt className="eyebrow">{active.inProgress ? "Status" : "Result"}</dt>
                <dd className="mt-1 text-fg/85">{active.outcome[0]}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-[12rem_1fr] md:gap-10">
        <div>
          <h3 className="eyebrow">Try to charge twice</h3>
          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted md:max-w-[11rem]">
            A browser demo of the design I'm building for TransactionHub. Simulated funds only.
          </p>
        </div>
        <Reveal className="min-w-0">
          <PaymentDemo />
        </Reveal>
      </div>
      <CaseStudy project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
