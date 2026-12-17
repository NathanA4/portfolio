import { ArrowUpRight, FlaskConical } from "lucide-react";
import { lazy, Suspense } from "react";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { Spotlight } from "../components/Spotlight";
import { publications, researchHighlights } from "../data/profile";

// The explorer is interactive but below the fold, so it loads in its own chunk.
const DispatchExplorer = lazy(() =>
  import("../components/DispatchExplorer").then((m) => ({ default: m.DispatchExplorer })),
);

export function Research() {
  const [paper, review] = publications;

  return (
    <Section
      id="research"
      index="03"
      title="Research"
      intro="My research is on how hybrid energy systems stay resilient when supply, demand, or the grid itself changes. The software I built for it became a peer-reviewed paper."
    >
      <div className="grid gap-10 md:grid-cols-[12rem_1fr]">
        <p className="eyebrow">Publications</p>
        <div className="space-y-6">
          <Reveal>
            <article className="rounded-2xl border border-line p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip border-accent/40 text-accent">{paper.status}</span>
                <span className="chip">{paper.year}</span>
                <span className="chip">Peer-reviewed journal</span>
              </div>
              <h3 className="mt-5 max-w-3xl font-display text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.1]">
                {paper.title}
              </h3>
              <p className="mt-3 text-[15px] text-fg/80">
                {paper.authors.split(", ").map((a, i, arr) => (
                  <span key={a}>
                    {a === "Natnael Kebere" ? <strong className="font-semibold text-fg">{a}</strong> : a}
                    {i < arr.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              <p className="mt-1 text-[15px] italic text-muted">{paper.venue}</p>
              <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-fg/80">{paper.abstract}</p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <a href={paper.url} target="_blank" rel="noopener" className="btn-solid">
                  Read on MDPI <ArrowUpRight size={14} />
                </a>
              </div>
              <p className="mt-6 font-mono text-[11px] text-muted">DOI {paper.doi}</p>
            </article>
          </Reveal>

          <Reveal delay={0.05}>
            <article className="flex flex-col gap-3 rounded-2xl border border-dashed border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <h3 className="font-display text-2xl leading-tight">{review.title}</h3>
                <p className="mt-1 text-sm text-muted">Co-authored manuscript, under review. Electricity, hydrogen, and thermal agents each run their own model, and a coordinator negotiates shared electricity through an asynchronous message handshake.</p>
              </div>
              <span className="chip shrink-0 self-start sm:self-center">{review.status}</span>
            </article>
          </Reveal>
        </div>

        <p className="eyebrow md:mt-10">What the paper contributes</p>
        <Spotlight className="rounded-2xl md:mt-10">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {researchHighlights.map((r, i) => (
            <li key={r.label} className="bg-bg p-6">
              <Reveal delay={i * 0.05}>
                <p className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h4 className="mt-2 text-[17px] font-medium">{r.label}</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{r.text}</p>
              </Reveal>
            </li>
          ))}
          </ul>
        </Spotlight>

        <div className="md:mt-10">
          <p className="eyebrow">Try the dispatch logic</p>
          <p className="mt-3 max-w-[11rem] text-[12px] leading-relaxed text-muted">
            <FlaskConical size={13} className="mb-1 inline text-accent" aria-hidden="true" /> A simplified browser version
            of the dispatch order from the paper, with synthetic profiles. The numbers are illustrative only.
          </p>
        </div>
        <Reveal className="min-w-0 md:mt-10">
          <Suspense fallback={<div className="h-[34rem] animate-pulse rounded-2xl border border-line bg-surface/40" />}>
            <DispatchExplorer />
          </Suspense>
        </Reveal>
      </div>
    </Section>
  );
}
