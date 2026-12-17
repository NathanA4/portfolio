import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { EnergyField } from "../components/EnergyField";
import { GitHubIcon, LinkedInIcon } from "../components/Icons";
import { profile, publications } from "../data/profile";
import { RESUME_PDF } from "../lib/paths";
import { sectionHref } from "../lib/sectionLinks";

const paper = publications[0];

export function Hero() {
  const reduced = useReducedMotion();
  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[100svh] max-w-page items-center gap-6 px-5 pb-16 pt-24 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:pb-10">
        <div className="relative z-10">
          <motion.p {...rise(0.05)} className="eyebrow mb-6 flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Software Engineer · {profile.location}
          </motion.p>

          <motion.h1
            {...rise(0.12)}
            className="font-display text-[clamp(3.4rem,9vw,7.25rem)] leading-[0.9] tracking-[-0.02em]"
          >
            Natnael
            <br />
            <span className="italic text-muted">Kebere</span>
          </motion.h1>

          <motion.p {...rise(0.22)} className="mt-7 max-w-xl text-[17px] leading-relaxed text-fg/80">
            {profile.tagline}
          </motion.p>

          <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href={sectionHref("projects")} className="btn-solid">
              See my work <ArrowDown size={14} />
            </a>
            <a href={RESUME_PDF} target="_blank" rel="noopener" className="btn">
              <FileText size={14} /> Resume
            </a>
            <a href={profile.links.github} target="_blank" rel="noopener" className="btn" aria-label="GitHub profile">
              <GitHubIcon size={14} />
              <span className="sr-only sm:not-sr-only">GitHub</span>
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener" className="btn" aria-label="LinkedIn profile">
              <LinkedInIcon size={14} />
              <span className="sr-only sm:not-sr-only">LinkedIn</span>
            </a>
          </motion.div>

          <motion.a
            {...rise(0.42)}
            href={paper.url}
            target="_blank"
            rel="noopener"
            className="group mt-12 flex max-w-xl items-start gap-4 border-t border-line pt-5"
          >
            <span className="eyebrow shrink-0 pt-0.5 text-accent">New paper</span>
            <span className="text-sm leading-snug text-muted transition-colors group-hover:text-fg">
              <span className="italic">{paper.title}</span>. Smart Cities (MDPI), 2026
              <ArrowUpRight
                size={14}
                className="ml-1 inline transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </motion.a>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="-mx-5 sm:mx-0"
        >
          <EnergyField className="h-[46svh] min-h-[320px] w-full sm:h-[52svh] lg:h-[78svh]" />
        </motion.div>
      </div>
    </section>
  );
}
