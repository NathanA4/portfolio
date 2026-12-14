import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { experience } from "../data/profile";

export function Experience() {
  const [openId, setOpenId] = useState<string>(experience[0].id);

  return (
    <Section
      id="experience"
      index="02"
      title="Experience"
      intro="Research engineering in the Energy Systems Lab and full-stack development on CityWatch, both at Ontario Tech University. Select a role to see what I worked on."
    >
      <ol className="relative space-y-4 md:ml-[12rem] md:pl-10">
        <span className="absolute bottom-2 left-0 top-2 hidden w-px bg-line md:block" aria-hidden="true" />
        {experience.map((e, i) => {
          const open = openId === e.id;
          return (
            <li key={e.id} id={`role-${e.id}`} className="relative">
              <Reveal delay={i * 0.06}>
                <span
                  className={`absolute -left-10 top-7 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 transition-colors md:block ${
                    open ? "border-accent bg-accent" : "border-line bg-bg"
                  }`}
                  aria-hidden="true"
                />
                <div
                  className={`rounded-2xl border transition-colors duration-300 ${
                    open ? "border-fg/25 bg-surface/60" : "border-line hover:border-fg/20"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? "" : e.id)}
                      aria-expanded={open}
                      aria-controls={`role-body-${e.id}`}
                      className="flex w-full items-start justify-between gap-6 p-5 text-left sm:p-7"
                    >
                      <span>
                        <span className="eyebrow block">
                          {e.start} to {e.end} · {e.kind}
                        </span>
                        <span className="mt-2 block font-display text-[1.9rem] leading-tight">{e.role}</span>
                        <span className="mt-1 block text-[15px] text-muted">
                          {e.org}, {e.place}
                        </span>
                      </span>
                      <ChevronDown
                        size={18}
                        className={`mt-1 shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`role-body-${e.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 sm:px-7 sm:pb-7">
                          <ul className="space-y-3">
                            {e.points.map((p) => (
                              <li key={p} className="grid grid-cols-[1rem_1fr] gap-3 text-[15px] leading-relaxed text-fg/80">
                                <span className="mt-[0.7em] h-px w-3 bg-accent" aria-hidden="true" />
                                {p}
                              </li>
                            ))}
                          </ul>
                          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                            {e.stack.map((s) => (
                              <li key={s} className="chip">
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
