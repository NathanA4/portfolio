import { ArrowUpRight, Download, FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/Icons";
import { Reveal } from "../components/Reveal";
import { profile } from "../data/profile";
import { RESUME_PDF } from "../lib/paths";

const links = [
  { label: "Email", handle: profile.links.email, href: `mailto:${profile.links.email}`, icon: Mail, note: "Best way to reach me" },
  { label: "LinkedIn", handle: "in/nathanielkebere", href: profile.links.linkedin, icon: LinkedInIcon, note: "Profile" },
  { label: "GitHub", handle: `@${profile.links.githubUser}`, href: profile.links.github, icon: GitHubIcon, note: "Code and projects" },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <p className="eyebrow">
            <span className="text-accent">08</span> / Contact
          </p>
          <h2 id="contact-title" className="mt-6 font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-tight">
            Get in <span className="italic text-accent">touch</span>
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-fg/80">
            I'm open to software engineering and full-stack roles, as well as research collaborations in applied AI and
            multi-agent systems. The best way to reach me is by email.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <ul className="border-t border-line">
            {links.map((l, i) => (
              <li key={l.label} className="border-b border-line">
                <Reveal delay={i * 0.05}>
                  <a
                    href={l.href}
                    {...(l.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener" })}
                    className="group flex items-center justify-between gap-6 py-6"
                  >
                    <span className="flex items-center gap-5">
                      <l.icon size={22} className="text-muted transition-colors group-hover:text-fg" />
                      <span>
                        <span className="block font-display text-3xl leading-none transition-colors group-hover:text-accent sm:text-4xl">
                          {l.label}
                        </span>
                        <span className="mt-1.5 block break-all font-mono text-[12px] text-muted">
                          {l.handle} · {l.note}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={22}
                      className="shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <div id="resume" className="rounded-2xl border border-line p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-10 shrink-0 place-items-center rounded-md border border-line bg-surface">
                  <FileText size={18} className="text-accent" aria-hidden="true" />
                </span>
                <h3 className="self-center text-[17px] font-medium">Resume</h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href={RESUME_PDF} target="_blank" rel="noopener" className="btn-solid">
                  View PDF <ArrowUpRight size={14} />
                </a>
                <a href={RESUME_PDF} download="Natnael_Kebere_Resume.pdf" className="btn">
                  <Download size={14} /> Download
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
