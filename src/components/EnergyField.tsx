import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type Carrier = "elec" | "h2" | "heat";
type Node = { id: string; label: string; note: string; p: [number, number, number]; kind: "source" | "store" | "convert" | "hub" | "load" };
type Edge = { a: string; b: string; c: Carrier };

// A simplified multi-carrier system, laid out in 3D. Edges carry electricity, hydrogen, or heat.
const NODES: Node[] = [
  { id: "pv", label: "Solar PV", note: "Variable generation that follows the sun.", p: [-1.0, -0.75, 0.35], kind: "source" },
  { id: "wind", label: "Wind", note: "Variable generation, often strongest at night.", p: [-1.15, 0.15, -0.45], kind: "source" },
  { id: "smr", label: "Nuclear", note: "Steady baseload that rarely changes output.", p: [-0.65, 0.85, 0.2], kind: "source" },
  { id: "bus", label: "Electric bus", note: "Every hour, supply and demand on the bus must balance.", p: [0, 0, 0], kind: "hub" },
  { id: "bat", label: "Battery", note: "First to respond to a deficit, within state-of-charge limits.", p: [0.15, -0.95, -0.35], kind: "store" },
  { id: "ely", label: "Electrolyzer", note: "Turns surplus electricity into hydrogen.", p: [0.35, 0.75, 0.55], kind: "convert" },
  { id: "h2", label: "H₂ storage", note: "Holds hydrogen for long gaps a battery can't cover.", p: [1.05, 0.95, 0.05], kind: "store" },
  { id: "fc", label: "Fuel cell", note: "Turns stored hydrogen back into power.", p: [0.85, 0.1, -0.75], kind: "convert" },
  { id: "p2h", label: "Power-to-heat", note: "Turns electricity into heat for district loads.", p: [0.45, -0.55, 0.85], kind: "convert" },
  { id: "tes", label: "Thermal store", note: "Buffers heat so it can be used later.", p: [1.15, -0.65, 0.35], kind: "store" },
  { id: "grid", label: "Grid", note: "Last resort in the dispatch order.", p: [-0.25, -0.2, -1.05], kind: "hub" },
  { id: "load", label: "City load", note: "The demand everything else exists to serve.", p: [1.25, 0.35, 1.0], kind: "load" },
];

const EDGES: Edge[] = [
  { a: "pv", b: "bus", c: "elec" },
  { a: "wind", b: "bus", c: "elec" },
  { a: "smr", b: "bus", c: "elec" },
  { a: "bus", b: "bat", c: "elec" },
  { a: "bus", b: "ely", c: "elec" },
  { a: "ely", b: "h2", c: "h2" },
  { a: "h2", b: "fc", c: "h2" },
  { a: "fc", b: "bus", c: "elec" },
  { a: "bus", b: "p2h", c: "elec" },
  { a: "p2h", b: "tes", c: "heat" },
  { a: "tes", b: "load", c: "heat" },
  { a: "fc", b: "tes", c: "heat" },
  { a: "grid", b: "bus", c: "elec" },
  { a: "bus", b: "load", c: "elec" },
  { a: "bat", b: "bus", c: "elec" },
];

type Colors = Record<Carrier | "fg" | "muted" | "line" | "bg" | "accent", string>;

function readColors(): Colors {
  const s = getComputedStyle(document.documentElement);
  const get = (n: string) => s.getPropertyValue(`--${n}`).trim().split(/\s+/).join(",");
  return {
    elec: get("elec"),
    h2: get("h2"),
    heat: get("heat"),
    fg: get("fg"),
    muted: get("muted"),
    line: get("line"),
    bg: get("bg"),
    accent: get("accent"),
  };
}

export function EnergyField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [hover, setHover] = useState<Node | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let colors = readColors();
    const themeObserver = new MutationObserver(() => (colors = readColors()));
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const byId = new Map(NODES.map((n) => [n.id, n]));
    // Particles travel along edges; a few per edge, offset in phase.
    const particles = EDGES.flatMap((e, i) =>
      Array.from({ length: 3 }, (_, k) => ({ e, t: (k / 3 + i * 0.137) % 1, speed: 0.12 + ((i * 7 + k * 3) % 5) * 0.02 })),
    );

    // Pointer: target tilt plus position in canvas space for hover hit-testing.
    const pointer = { x: -9999, y: -9999, tx: 0, ty: 0, inside: false };
    let rotY = 0.6;
    let tiltX = 0;
    let tiltY = 0;
    let hovered: string | null = null;
    let projected: { id: string; x: number; y: number; z: number; s: number }[] = [];

    const onMove = (ev: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = ev.clientX - r.left;
      pointer.y = ev.clientY - r.top;
      pointer.tx = (ev.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (ev.clientY / window.innerHeight - 0.5) * 2;
      pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= r.width && pointer.y <= r.height;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const project = (p: [number, number, number]) => {
      const [x0, y0, z0] = p;
      const cy = Math.cos(rotY + tiltX * 0.5);
      const sy = Math.sin(rotY + tiltX * 0.5);
      const x1 = x0 * cy - z0 * sy;
      const z1 = x0 * sy + z0 * cy;
      const cx = Math.cos(tiltY * 0.35);
      const sx = Math.sin(tiltY * 0.35);
      const y2 = y0 * cx - z1 * sx;
      const z2 = y0 * sx + z1 * cx;
      const scale = w < 520 ? w * 0.3 : Math.min(w, h) * 0.4;
      const cx0 = w < 520 ? w / 2 - 18 : w / 2;
      const persp = 3.2 / (3.2 + z2);
      return { x: cx0 + x1 * scale * persp, y: h / 2 + y2 * scale * persp, z: z2, s: persp };
    };

    let last = performance.now();
    let raf = 0;
    let visible = true;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduced) rotY += dt * 0.08;
      tiltX += (pointer.tx - tiltX) * 0.04;
      tiltY += (pointer.ty - tiltY) * 0.04;

      ctx.clearRect(0, 0, w, h);

      projected = NODES.map((n) => ({ id: n.id, ...project(n.p) }));
      const P = new Map(projected.map((p) => [p.id, p]));

      // Hit-test hover against projected nodes.
      let nextHover: string | null = null;
      if (pointer.inside) {
        let best = 28;
        for (const p of projected) {
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d < best) {
            best = d;
            nextHover = p.id;
          }
        }
      }
      if (nextHover !== hovered) {
        hovered = nextHover;
        setHover(hovered ? byId.get(hovered) ?? null : null);
        canvas.style.cursor = hovered ? "pointer" : "default";
      }
      const related = (e: Edge) => !hovered || e.a === hovered || e.b === hovered;

      // Edges
      for (const e of EDGES) {
        const a = P.get(e.a)!;
        const b = P.get(e.b)!;
        const depth = (a.s + b.s) / 2;
        const on = related(e);
        ctx.strokeStyle = `rgba(${on && hovered ? colors[e.c] : colors.muted},${(on ? (hovered ? 0.7 : 0.28) : 0.08) * depth})`;
        ctx.lineWidth = on && hovered ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Particles
      for (const pt of particles) {
        if (!reduced) pt.t = (pt.t + dt * pt.speed * (hovered && related(pt.e) ? 2.2 : 1)) % 1;
        const a = P.get(pt.e.a)!;
        const b = P.get(pt.e.b)!;
        const x = a.x + (b.x - a.x) * pt.t;
        const y = a.y + (b.y - a.y) * pt.t;
        const on = related(pt.e);
        const fade = Math.sin(pt.t * Math.PI);
        ctx.fillStyle = `rgba(${colors[pt.e.c]},${(on ? 0.95 : 0.15) * fade})`;
        ctx.beginPath();
        ctx.arc(x, y, (on && hovered ? 2.4 : 1.8) * ((a.s + b.s) / 2), 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes, far to near so near ones paint on top.
      const order = [...projected].sort((p, q) => q.z - p.z);
      for (const p of order) {
        const n = byId.get(p.id)!;
        const isHover = hovered === p.id;
        const dim = hovered && !isHover && !EDGES.some((e) => (e.a === hovered && e.b === p.id) || (e.b === hovered && e.a === p.id));
        const r = (n.kind === "hub" ? 5 : n.kind === "load" ? 6 : 4) * p.s * (isHover ? 1.5 : 1);
        ctx.fillStyle = `rgb(${colors.bg})`;
        ctx.strokeStyle = `rgba(${isHover || n.kind === "load" ? colors.accent : colors.fg},${dim ? 0.25 : 0.9})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (n.kind === "hub" || n.kind === "load") {
          ctx.fillStyle = `rgba(${n.kind === "load" ? colors.accent : colors.fg},${dim ? 0.25 : 0.9})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.font = `${isHover ? 500 : 400} 10.5px "JetBrains Mono Variable", ui-monospace, monospace`;
        ctx.fillStyle = `rgba(${colors.fg},${dim ? 0.2 : isHover ? 1 : 0.55 * p.s})`;
        ctx.fillText(n.label, p.x + r + 6, p.y + 3.5);
      }

      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) start();
    });
    io.observe(wrap);
    const onVis = () => {
      visible = !document.hidden;
      if (visible) start();
    };
    document.addEventListener("visibilitychange", onVis);

    // With reduced motion we still redraw on pointer moves so hover remains usable.
    const onReducedMove = () => reduced && requestAnimationFrame(draw);
    if (reduced) window.addEventListener("pointermove", onReducedMove, { passive: true });
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointermove", onReducedMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 touch-pan-y" />
      <div
        className="pointer-events-none absolute bottom-3 left-0 right-0 flex justify-center px-4 sm:bottom-6"
        aria-live="polite"
      >
        <p className="min-h-[2.5rem] max-w-sm text-center font-mono text-[11px] leading-relaxed text-muted">
          {hover ? (
            <>
              <span className="text-fg">{hover.label}</span> · {hover.note}
            </>
          ) : (
            <>
              <span className="text-elec">●</span> electricity <span className="ml-2 text-h2">●</span> hydrogen{" "}
              <span className="ml-2 text-heat">●</span> heat
              <span className="hidden sm:inline"> · hover a node</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
