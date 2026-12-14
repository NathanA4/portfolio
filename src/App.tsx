import { ArrowUpRight } from "lucide-react";

export default function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-page flex-col justify-center px-5 sm:px-8">
      <p className="eyebrow mb-6">Software Engineer · Oshawa, Ontario</p>
      <h1 className="font-display text-[clamp(3.4rem,9vw,7.25rem)] leading-[0.9] tracking-[-0.02em]">
        Natnael <span className="italic text-muted">Kebere</span>
      </h1>
      <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-fg/80">
        Full-stack software for energy systems research, applied AI, and real-time data.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href="https://github.com/NathanA4" target="_blank" rel="noopener" className="btn">
          GitHub <ArrowUpRight size={14} />
        </a>
        <a href="https://www.linkedin.com/in/nathanielkebere" target="_blank" rel="noopener" className="btn">
          LinkedIn <ArrowUpRight size={14} />
        </a>
      </div>
    </main>
  );
}
