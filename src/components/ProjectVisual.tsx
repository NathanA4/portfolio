import { useEffect, useState } from "react";
import type { Project } from "../data/profile";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/**
 * Small animated diagrams that explain what each project does.
 * They are illustrations of the idea, not screenshots of the product.
 */
export function ProjectVisual({ kind, active }: { kind: Project["visual"]; active: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);
  const animate = active && !reduced;

  useEffect(() => {
    if (!animate) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 900);
    return () => window.clearInterval(id);
  }, [animate]);

  const common = "h-full w-full";
  switch (kind) {
    case "payments":
      return <PaymentsArt tick={tick} className={common} />;
    case "parking":
      return <ParkingArt tick={tick} className={common} />;
    case "detection":
      return <DetectionArt tick={tick} className={common} />;
    case "parts":
      return <PartsArt tick={tick} className={common} />;
  }
}

function PaymentsArt({ tick, className }: { tick: number; className: string }) {
  // A request passes through the engine to the gateway and ledger; a retry stops at the key check.
  const step = tick % 6;
  const retry = step >= 4;
  const boxes = [
    { x: 8, y: 46, label: "Client", on: step === 0 || step === 4 },
    { x: 70, y: 46, label: "Key check", on: step === 1 || step === 5 },
    { x: 132, y: 46, label: "Engine", on: step === 2 },
    { x: 188, y: 16, label: "Gateway", on: step === 3 },
    { x: 188, y: 76, label: "Ledger", on: step === 3 },
  ];
  const width = (l: string) => (l === "Key check" ? 48 : 44);
  const line = (on: boolean) => ({ stroke: on ? "rgb(var(--accent))" : "rgb(var(--fg) / 0.25)", fill: "none" });
  return (
    <svg viewBox="0 0 240 120" className={className} aria-hidden="true">
      <path d="M52 57 H70" {...line(step === 1 || step === 5)} />
      <path d="M118 57 H132" {...line(step === 2)} />
      <path d="M176 57 H182 V27 H188 M182 57 V87 H188" {...line(step === 3)} />
      {boxes.map((b) => (
        <g key={b.label}>
          <rect
            x={b.x}
            y={b.y}
            width={width(b.label)}
            height={22}
            rx={3}
            fill={b.on ? "rgb(var(--accent) / 0.12)" : "rgb(var(--bg))"}
            stroke={b.on ? "rgb(var(--accent))" : "rgb(var(--line))"}
          />
          <text
            x={b.x + width(b.label) / 2}
            y={b.y + 13.5}
            textAnchor="middle"
            className={`font-mono text-[7.5px] ${b.on ? "fill-fg" : "fill-muted"}`}
          >
            {b.label}
          </text>
        </g>
      ))}
      <text x={8} y={112} className="fill-muted font-mono text-[7.5px]">
        {retry ? "retry: same key, charged once" : "new payment"}
      </text>
    </svg>
  );
}

function ParkingArt({ tick, className }: { tick: number; className: string }) {
  const cols = 10;
  const rows = 3;
  const occupied = (i: number) => ((i * 7 + Math.floor(tick / 2) * (i % 3 === 0 ? 1 : 0)) % 5) < 3;
  const free = Array.from({ length: cols * rows }, (_, i) => !occupied(i)).filter(Boolean).length;
  return (
    <svg viewBox="0 0 240 120" className={className} aria-hidden="true">
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const x = 14 + c * 21.5;
        const y = 10 + r * 30 + (r === 2 ? 8 : 0);
        const occ = occupied(i);
        return (
          <g key={i}>
            <rect x={x} y={y} width={17} height={24} rx={2} fill="none" stroke="rgb(var(--line))" />
            {occ ? (
              <>
                <rect x={x + 3} y={y + 4} width={11} height={16} rx={3} fill="rgb(var(--fg) / 0.2)" />
                <rect x={x + 1.5} y={y + 2.5} width={14} height={19} rx={2} fill="none" stroke="rgb(var(--accent))" strokeWidth={1} />
              </>
            ) : (
              <circle cx={x + 8.5} cy={y + 12} r={2.4} fill="rgb(var(--h2))" />
            )}
          </g>
        );
      })}
      <text x={226} y={115} textAnchor="end" className="fill-muted font-mono text-[8px]">
        {free} available
      </text>
    </svg>
  );
}

function DetectionArt({ tick, className }: { tick: number; className: string }) {
  const feeds = [0, 1, 2];
  return (
    <svg viewBox="0 0 240 120" className={className} aria-hidden="true">
      {feeds.map((f) => {
        const x0 = 8 + f * 77;
        const t = (tick + f * 2) % 8;
        const bx = x0 + 8 + t * 5;
        return (
          <g key={f}>
            <rect x={x0} y={18} width={70} height={56} rx={3} fill="rgb(var(--fg) / 0.05)" stroke="rgb(var(--line))" />
            <rect x={bx} y={40} width={22} height={18} fill="none" stroke="rgb(var(--accent))" />
            <rect x={bx} y={33} width={22} height={7} fill="rgb(var(--accent))" />
            <text x={bx + 1.5} y={38.5} className="fill-bg font-mono text-[5.5px]">
              car .9{(f + t) % 10}
            </text>
            {f === 1 && (
              <>
                <rect x={x0 + 46} y={30} width={12} height={28} fill="none" stroke="rgb(var(--h2))" />
                <rect x={x0 + 46} y={23} width={22} height={7} fill="rgb(var(--h2))" />
                <text x={x0 + 47.5} y={28.5} className="fill-bg font-mono text-[5.5px]">
                  person
                </text>
              </>
            )}
            <text x={x0} y={12} className="fill-muted font-mono text-[7px]">
              feed {f + 1} · 25 fps
            </text>
          </g>
        );
      })}
      {/* log stream */}
      {Array.from({ length: 3 }, (_, i) => (
        <rect key={i} x={8} y={86 + i * 9} width={150 - ((tick + i) % 4) * 20} height={4} rx={2} fill="rgb(var(--fg) / 0.12)" />
      ))}
      <text x={232} y={112} textAnchor="end" className="fill-muted font-mono text-[7px]">
        → MongoDB
      </text>
    </svg>
  );
}

function PartsArt({ tick, className }: { tick: number; className: string }) {
  const parts = ["Wing", "Engine", "Landing gear", "Avionics"];
  const sel = tick % parts.length;
  return (
    <svg viewBox="0 0 240 120" className={className} aria-hidden="true">
      {/* simple aircraft silhouette */}
      <g transform="translate(150 60)" fill="none" stroke="rgb(var(--fg) / 0.5)" strokeWidth={1}>
        <path d="M-50 0 L48 0 M40 -3 L50 0 L40 3" />
        <path d="M-5 0 L-22 -40 L-12 -40 L12 0 L-12 40 L-22 40 Z" stroke={sel === 0 ? "rgb(var(--accent))" : undefined} />
        <ellipse cx={-8} cy={-20} rx={6} ry={3} stroke={sel === 1 ? "rgb(var(--accent))" : undefined} />
        <ellipse cx={-8} cy={20} rx={6} ry={3} stroke={sel === 1 ? "rgb(var(--accent))" : undefined} />
        <circle cx={10} cy={8} r={3} stroke={sel === 2 ? "rgb(var(--accent))" : undefined} />
        <rect x={34} y={-3} width={8} height={6} stroke={sel === 3 ? "rgb(var(--accent))" : undefined} />
        <path d="M-50 0 L-58 -14 L-52 -14 L-42 0" />
      </g>
      {parts.map((p, i) => (
        <g key={p}>
          <rect
            x={10}
            y={16 + i * 24}
            width={74}
            height={18}
            rx={3}
            fill={i === sel ? "rgb(var(--accent) / 0.12)" : "none"}
            stroke={i === sel ? "rgb(var(--accent))" : "rgb(var(--line))"}
          />
          <text x={17} y={28 + i * 24} className={`font-mono text-[8px] ${i === sel ? "fill-fg" : "fill-muted"}`}>
            {p}
          </text>
        </g>
      ))}
    </svg>
  );
}
