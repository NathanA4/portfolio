import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { evidenceLabels, skillEvidence, skills } from "../data/profile";

const anchorFor = (id: string) =>
  ({ esl: "#role-esl", citywatch: "#role-citywatch", portfolio: "#top" })[id] ?? `#project-${id}`;

export function Skills() {
  const [selected, setSelected] = useState("Flask");
  const evidence = skillEvidence[selected] ?? [];
  const usedCount = Object.keys(skillEvidence).length;

  return (
    <Section
      id="skills"
      index="05"
      title="Skills"
      intro={
        <>
          Rather than rate myself with progress bars, I've linked each tool to where I actually used it. Select a skill to
          see the evidence. Skills marked <span className="text-accent">●</span> show up in the work on this page.
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div className="divide-y divide-line border-y border-line">
          {skills.map((g, gi) => (
            <Reveal key={g.label} delay={gi * 0.05}>
              <div className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <h3 className="eyebrow pt-2">{g.label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => {
                    const has = Boolean(skillEvidence[s]);
                    const on = s === selected;
                    return (
                      <li key={s}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => setSelected(s)}
                          onMouseEnter={() => setSelected(s)}
                          className={`relative flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[14px] transition-all duration-200 ${
                            on
                              ? "border-fg bg-fg text-bg"
                              : "border-line hover:-translate-y-0.5 hover:border-fg/40"
                          }`}
                        >
                          {has && (
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${on ? "bg-bg" : "bg-accent"}`}
                              aria-hidden="true"
                            />
                          )}
                          {s}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start" aria-live="polite">
          <div className="rounded-2xl border border-line p-6">
            <p className="eyebrow">Where I used it</p>
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <p className="mt-3 font-display text-4xl">{selected}</p>
                {evidence.length ? (
                  <ul className="mt-5 space-y-1">
                    {evidence.map((id) => (
                      <li key={id}>
                        <a
                          href={anchorFor(id)}
                          className="group flex items-center justify-between gap-3 rounded-lg py-2 text-[15px] text-fg/85 hover:text-fg"
                        >
                          <span className="link-underline">{evidenceLabels[id]}</span>
                          <ArrowRight
                            size={14}
                            className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-[15px] leading-relaxed text-muted">
                    Part of my toolkit, but not tied to one of the projects featured here.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-4 font-mono text-[11px] text-muted">
            {usedCount} of {skills.reduce((a, g) => a + g.items.length, 0)} skills are linked to work on this page
          </p>
        </div>
      </div>
    </Section>
  );
}
