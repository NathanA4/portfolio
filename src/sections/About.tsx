import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { about, profile } from "../data/profile";

const facts = [
  { k: "Focus", v: "Multi-agent systems, LLM agents, full-stack engineering, energy modelling" },
  { k: "Studying", v: `B.Eng. Software Engineering, ${profile.school}` },
  { k: "Graduating", v: profile.graduation },
  { k: "Based in", v: profile.location },
];

export function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="grid gap-12 md:grid-cols-[12rem_1fr] md:gap-10">
        <div className="hidden md:block" />
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-[17px] leading-relaxed text-fg/85">
            {about.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={i === 0 ? "font-display text-[1.65rem] leading-snug text-fg" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <dl className="divide-y divide-line border-y border-line">
              {facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[7rem_1fr] gap-4 py-3.5 text-sm">
                  <dt className="eyebrow pt-0.5">{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
