import { GraduationCap } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { education } from "../data/profile";

export function Education() {
  return (
    <Section id="education" index="06" title="Education">
      <div className="grid gap-10 md:grid-cols-[12rem_1fr]">
        <p className="eyebrow">{education.period}</p>
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="flex items-start gap-4">
                <GraduationCap size={22} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-3xl leading-tight">{education.school}</h3>
                  <p className="mt-1 text-fg/80">{education.degree}</p>
                  <p className="mt-1 text-sm text-muted">{education.place}</p>
                </div>
              </div>
              <ul className="mt-8 space-y-3 text-[15px] text-fg/80">
                {education.notes.map((n) => (
                  <li key={n} className="flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Relevant courses</p>
              <ul className="flex flex-wrap gap-2">
                {education.courses.map((c) => (
                  <li key={c} className="rounded-full border border-line px-3 py-1.5 text-sm">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
