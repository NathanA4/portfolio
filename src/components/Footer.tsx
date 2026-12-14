import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-3 px-5 py-8 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="font-mono">Built with React, TypeScript, and Canvas · Hosted on GitHub Pages</p>
      </div>
    </footer>
  );
}
