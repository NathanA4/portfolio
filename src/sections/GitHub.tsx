import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { GitHubIcon } from "../components/Icons";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { Spotlight } from "../components/Spotlight";
import snapshot from "../data/repos.json";
import { profile } from "../data/profile";

type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  pushed_at: string;
};

// Work repositories that should not be showcased here.
const HIDDEN = new Set(["Backend-NRHESS"]);

// Featured repositories, matching the pins on the GitHub profile, with notes written for this page.
const FEATURED: Record<string, string> = {
  transactionhub: "Payment processing platform built with Java, Spring Boot, and Next.js. In progress, using simulated funds only.",
  portfolio: "This website, built with React, TypeScript, and Tailwind CSS.",
  "Airplane-Parts-Management-System": "Full-stack app for aircraft component selection and configuration management.",
};

const LANG_COLOR: Record<string, string> = {
  Python: "rgb(var(--h2))",
  JavaScript: "rgb(var(--elec))",
  TypeScript: "rgb(var(--accent))",
  Vue: "rgb(var(--h2) / 0.55)",
  Java: "rgb(var(--heat))",
  CSS: "rgb(var(--heat) / 0.8)",
};

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function GitHubSection() {
  const [repos, setRepos] = useState<Repo[]>((snapshot as Repo[]).filter((r) => !HIDDEN.has(r.name)));
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    fetch(`https://api.github.com/users/${profile.links.githubUser}/repos?per_page=100&sort=pushed`, {
      signal: ctrl.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Repo[]) => {
        if (Array.isArray(data) && data.length) {
          setRepos(data.filter((r) => r.name !== profile.links.githubUser && !HIDDEN.has(r.name)));
          setLive(true);
        }
      })
      .catch(() => {
        /* keep the bundled snapshot */
      })
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, []);

  const featured = Object.keys(FEATURED)
    .map((n) => repos.find((r) => r.name === n))
    .filter((r): r is Repo => Boolean(r));

  const langs = Object.entries(
    repos.reduce<Record<string, number>>((acc, r) => {
      if (r.language) acc[r.language] = (acc[r.language] ?? 0) + 1;
      return acc;
    }, {}),
  ).sort((a, b) => b[1] - a[1]);
  const total = langs.reduce((a, [, n]) => a + n, 0);
  const latest = [...repos].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at)).slice(0, 4);

  return (
    <Section
      id="github"
      index="07"
      title="On GitHub"
      intro="A few public repositories. Not all of my research and CityWatch work is public, so this is only part of the picture."
    >
      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <Spotlight className="self-start rounded-2xl">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {featured.map((r, i) => (
            <li key={r.name} className={`bg-bg ${featured.length % 2 && i === featured.length - 1 ? "sm:col-span-2" : ""}`}>
              <Reveal delay={i * 0.05} className="h-full">
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noopener"
                  className="group flex h-full flex-col p-6 transition-colors hover:bg-surface/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="break-all font-mono text-[14px]">{r.name}</h3>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </div>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted">{FEATURED[r.name]}</p>
                  <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
                    {r.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: LANG_COLOR[r.language] ?? "rgb(var(--muted))" }}
                          aria-hidden="true"
                        />
                        {r.language}
                      </span>
                    )}
                    {r.stargazers_count > 0 && (
                      <span className="flex items-center gap-1">
                        <Star size={11} aria-hidden="true" /> {r.stargazers_count}
                      </span>
                    )}
                    {r.fork && (
                      <span className="flex items-center gap-1">
                        <GitFork size={11} aria-hidden="true" /> fork
                      </span>
                    )}
                    <span>updated {timeAgo(r.pushed_at)}</span>
                  </p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
        </Spotlight>

        <Reveal delay={0.1}>
          <div className="space-y-8">
            <div>
              <p className="eyebrow">Languages across {repos.length} public repos</p>
              <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-line" role="img" aria-label={`Languages: ${langs.map(([l]) => l).join(", ")}`}>
                {langs.map(([l, n]) => (
                  <span key={l} style={{ width: `${(n / total) * 100}%`, background: LANG_COLOR[l] ?? "rgb(var(--muted))" }} />
                ))}
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
                {langs.map(([l]) => (
                  <li key={l} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLOR[l] ?? "rgb(var(--muted))" }} aria-hidden="true" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Recently pushed</p>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {latest.map((r) => (
                  <li key={r.name}>
                    <a href={r.html_url} target="_blank" rel="noopener" className="flex items-center justify-between gap-3 py-2.5 text-[13px] hover:text-accent">
                      <span className="truncate font-mono">{r.name}</span>
                      <span className="shrink-0 font-mono text-[11px] text-muted">{timeAgo(r.pushed_at)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <a href={profile.links.github} target="_blank" rel="noopener" className="btn">
              <GitHubIcon size={14} /> github.com/{profile.links.githubUser}
            </a>
            <p className="font-mono text-[10px] text-muted">{live ? "Live from the GitHub API" : "Snapshot. Live data unavailable."}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
