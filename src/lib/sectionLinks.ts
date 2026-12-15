// Clean section URLs: /portfolio/ for the top of the page and /portfolio/research for a section,
// instead of #top and #research. Clicks scroll smoothly and update the address bar.
import { sections } from "../data/profile";

const BASE = import.meta.env.BASE_URL;
const isSection = (id: string) => sections.some((s) => s.id === id);

export const sectionHref = (id: string) => (id === "top" ? BASE : `${BASE}${id}`);

function idFromPath(pathname: string): string | null {
  if (!pathname.startsWith(BASE)) return null;
  const rest = pathname.slice(BASE.length).replace(/\/$/, "").replace(/\.html$/, "");
  if (rest === "" || rest === "index") return "top";
  return isSection(rest) ? rest : null;
}

function scrollToId(id: string, smooth: boolean): boolean {
  const behavior: ScrollBehavior = smooth ? "smooth" : "auto";
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior });
  if (el.tabIndex >= 0 || el.hasAttribute("tabindex")) el.focus({ preventScroll: true });
  return true;
}

/** Scroll to a section and show its clean URL in the address bar. */
export function goToSection(id: string) {
  if (!scrollToId(id, true)) return;
  const url = sectionHref(id);
  if (location.pathname !== url || location.hash) history.pushState(null, "", url);
}

export function installSectionLinks() {
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.("a");
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;

    // In-page anchors (#main, #role-esl): scroll without putting a # in the address bar.
    if (url.hash && url.pathname === location.pathname) {
      if (scrollToId(decodeURIComponent(url.hash.slice(1)), true)) e.preventDefault();
      return;
    }
    const id = idFromPath(url.pathname);
    if (id) {
      e.preventDefault();
      goToSection(id);
    }
  });

  window.addEventListener("popstate", () => {
    const id = idFromPath(location.pathname);
    if (id) scrollToId(id, true);
  });

  // Opened directly at /portfolio/research (or an old #research link): jump there once rendered.
  const legacy = location.hash.slice(1);
  const initial = legacy || idFromPath(location.pathname);
  if (legacy) history.replaceState(null, "", sectionHref(isSection(legacy) ? legacy : "top"));
  if (initial && initial !== "top") {
    // Re-align a few times while fonts and content settle, unless the visitor starts scrolling.
    let userScrolled = false;
    const stop = () => (userScrolled = true);
    for (const ev of ["wheel", "touchstart", "keydown", "mousedown"]) {
      window.addEventListener(ev, stop, { once: true, passive: true });
    }
    const jump = () => !userScrolled && scrollToId(initial, false);
    requestAnimationFrame(() => requestAnimationFrame(jump));
    window.addEventListener("load", () => {
      jump();
      document.fonts?.ready.then(jump);
      setTimeout(jump, 400);
      setTimeout(jump, 1000);
    }, { once: true });
  }
}
