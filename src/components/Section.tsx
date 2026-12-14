import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  index: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Shared section frame: numbered eyebrow, serif heading, optional intro. */
export function Section({ id, index, title, intro, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-line ${className}`}>
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[12rem_1fr] md:gap-10">
            <p className="eyebrow pt-2">
              <span className="text-accent">{index}</span> / {title}
            </p>
            <div>
              <h2 id={`${id}-title`} className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
                {title}
              </h2>
              {intro && <div className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{intro}</div>}
            </div>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
