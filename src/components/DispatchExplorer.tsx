import { useId, useMemo, useState } from "react";
import { HOURS, OUTAGE, PRESETS, simulate, type Config, type Hour } from "../lib/dispatch";

type SeriesKey = "nuclear" | "wind" | "solar" | "batteryOut" | "fuelCell" | "grid" | "unmet";

const SERIES: { key: SeriesKey; label: string; color: string }[] = [
  { key: "nuclear", label: "Nuclear", color: "rgb(var(--muted) / 0.55)" },
  { key: "wind", label: "Wind", color: "rgb(var(--fg) / 0.28)" },
  { key: "solar", label: "Solar", color: "rgb(var(--elec) / 0.85)" },
  { key: "batteryOut", label: "Battery", color: "rgb(var(--accent) / 0.75)" },
  { key: "fuelCell", label: "Fuel cell (H₂)", color: "rgb(var(--h2) / 0.8)" },
  { key: "grid", label: "Grid import", color: "rgb(var(--muted) / 0.25)" },
  { key: "unmet", label: "Unmet demand", color: "rgb(var(--heat) / 0.9)" },
];

const W = 720;
const H = 260;
const PAD = { l: 34, r: 8, t: 10, b: 22 };
const SOC_H = 46;

function Slider(props: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-[13px]">
        <label htmlFor={id}>{props.label}</label>
        <output htmlFor={id} className="font-mono text-[12px] text-muted">
          {props.value} {props.unit}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={props.min}
        max={props.max}
        step={props.step ?? 1}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        className="range w-full"
      />
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 text-[13px]">
      {label}
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative h-5 w-9 shrink-0 rounded-full bg-line transition-colors peer-checked:bg-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-bg shadow transition-transform ${checked ? "translate-x-[18px]" : "translate-x-0.5"}`}
        />
      </span>
    </label>
  );
}

const fmt = (n: number, d = 0) => n.toLocaleString("en-CA", { maximumFractionDigits: d, minimumFractionDigits: d });

export function DispatchExplorer() {
  const [config, setConfig] = useState<Config>(PRESETS[1].config);
  const [preset, setPreset] = useState<number | null>(1);
  const [hover, setHover] = useState<number | null>(null);
  const { hours, summary } = useMemo(() => simulate(config), [config]);

  const set = <K extends keyof Config>(k: K, v: Config[K]) => {
    setConfig((c) => ({ ...c, [k]: v }));
    setPreset(null);
  };

  const maxY = 50;
  const x = (h: number) => PAD.l + (h / (HOURS - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / maxY) * (H - PAD.t - PAD.b);

  const areas = useMemo(() => {
    const base = new Array(HOURS).fill(0);
    return SERIES.map((s) => {
      const top = hours.map((hr, i) => base[i] + (hr[s.key] as number));
      const pts = [
        ...top.map((v, i) => `${x(i)},${y(v)}`),
        ...base.map((v, i) => `${x(i)},${y(v)}`).reverse(),
      ].join(" ");
      top.forEach((v, i) => (base[i] = v));
      return { ...s, pts };
    });
  }, [hours]);

  const demandPath = hours.map((hr, i) => `${i ? "L" : "M"}${x(i)},${y(hr.demand)}`).join("");
  const socY = (v: number) => H + 18 + (1 - v) * SOC_H;
  const socPath = (k: "soc" | "h2") => hours.map((hr, i) => `${i ? "L" : "M"}${x(i)},${socY(hr[k])}`).join("");

  const onPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const h = Math.round(((px - PAD.l) / (W - PAD.l - PAD.r)) * (HOURS - 1));
    setHover(h >= 0 && h < HOURS ? h : null);
  };
  const hv: Hour | null = hover != null ? hours[hover] : null;

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-[17rem_1fr]">
      {/* Controls */}
      <div className="space-y-5 border-b border-line bg-surface/50 p-5 sm:p-6 lg:border-b-0 lg:border-r">
        <div>
          <p className="eyebrow mb-2.5">Scenarios</p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Scenario presets">
            {PRESETS.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={preset === i}
                onClick={() => {
                  setConfig(p.config);
                  setPreset(i);
                }}
                className={`rounded-full border px-2.5 py-1 text-[12px] transition-colors ${
                  preset === i ? "border-fg bg-fg text-bg" : "border-line hover:border-fg/40"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
          <p className="mt-2.5 min-h-[2.6rem] text-[12px] leading-snug text-muted">
            {preset != null ? PRESETS[preset].note : "Custom mix. Adjust the sliders and watch the dispatch respond."}
          </p>
        </div>
        <Slider label="Solar" unit="MW" value={config.solar} min={0} max={60} onChange={(v) => set("solar", v)} />
        <Slider label="Wind" unit="MW" value={config.wind} min={0} max={40} onChange={(v) => set("wind", v)} />
        <Slider label="Nuclear baseload" unit="MW" value={config.nuclear} min={0} max={20} onChange={(v) => set("nuclear", v)} />
        <Slider label="Battery" unit="MWh" value={config.battery} min={0} max={80} step={5} onChange={(v) => set("battery", v)} />
        <div className="space-y-3 border-t border-line pt-4">
          <Toggle label="Hydrogen storage" checked={config.hydrogen} onChange={(v) => set("hydrogen", v)} />
          <Toggle label="Grid outage (hours 30 to 54)" checked={config.outage} onChange={(v) => set("outage", v)} />
        </div>
      </div>

      {/* Chart + metrics */}
      <div className="min-w-0 p-5 sm:p-6">
        <dl className="mb-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4" aria-live="polite">
          {[
            { k: "Unmet demand", v: `${fmt(summary.unmetPct, 1)}%`, warn: summary.unmetPct > 0.05 },
            { k: "Unmet in outage", v: config.outage ? `${fmt(summary.outageUnmetPct, 1)}%` : "n/a", warn: summary.outageUnmetPct > 0.05 },
            { k: "Self-sufficiency", v: `${fmt(summary.selfSufficiency)}%` },
            { k: "Curtailed", v: `${fmt(summary.curtailed)} MWh` },
          ].map((m) => (
            <div key={m.k} className="bg-bg px-3.5 py-3">
              <dt className="text-[11px] text-muted">{m.k}</dt>
              <dd className={`mt-0.5 font-mono text-lg tabular-nums ${m.warn ? "text-heat" : ""}`}>{m.v}</dd>
            </div>
          ))}
        </dl>

        <div className="relative">
          <svg
            viewBox={`0 0 ${W} ${H + SOC_H + 30}`}
            className="h-auto w-full touch-pan-y select-none"
            onPointerMove={onPointer}
            onPointerLeave={() => setHover(null)}
            role="img"
            aria-label={`Hourly supply over ${HOURS} hours. Unmet demand ${fmt(summary.unmetPct, 1)} percent, self-sufficiency ${fmt(summary.selfSufficiency)} percent.`}
          >
            {config.outage && (
              <g>
                <rect
                  x={x(OUTAGE.from)}
                  y={PAD.t}
                  width={x(OUTAGE.to) - x(OUTAGE.from)}
                  height={H - PAD.t - PAD.b + SOC_H + 28}
                  fill="rgb(var(--heat) / 0.06)"
                />
                <text x={x(OUTAGE.from) + 6} y={PAD.t + 12} className="fill-heat font-mono text-[10px]">
                  grid outage
                </text>
              </g>
            )}
            {[0, 10, 20, 30, 40, 50].map((v) => (
              <g key={v}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="rgb(var(--line))" strokeWidth={1} />
                <text x={PAD.l - 6} y={y(v) + 3} textAnchor="end" className="fill-muted font-mono text-[9px]">
                  {v}
                </text>
              </g>
            ))}
            {[0, 24, 48, 71].map((h) => (
              <text key={h} x={x(h)} y={H - 6} textAnchor="middle" className="fill-muted font-mono text-[9px]">
                {h === 71 ? "72h" : `${h}h`}
              </text>
            ))}
            {areas.map((a) => (
              <polygon key={a.key} points={a.pts} fill={a.color} className="transition-[fill] duration-300" />
            ))}
            <path d={demandPath} fill="none" stroke="rgb(var(--fg))" strokeWidth={1.5} strokeDasharray="4 3" />

            {/* storage levels */}
            <text x={PAD.l - 6} y={socY(1) + 3} textAnchor="end" className="fill-muted font-mono text-[9px]">
              100%
            </text>
            <text x={PAD.l - 6} y={socY(0) + 3} textAnchor="end" className="fill-muted font-mono text-[9px]">
              0
            </text>
            <line x1={PAD.l} x2={W - PAD.r} y1={socY(0)} y2={socY(0)} stroke="rgb(var(--line))" />
            {config.battery > 0 && <path d={socPath("soc")} fill="none" stroke="rgb(var(--accent))" strokeWidth={1.5} />}
            {config.hydrogen && <path d={socPath("h2")} fill="none" stroke="rgb(var(--h2))" strokeWidth={1.5} />}

            {hv && (
              <line x1={x(hv.h)} x2={x(hv.h)} y1={PAD.t} y2={socY(0)} stroke="rgb(var(--fg) / 0.5)" strokeWidth={1} />
            )}
          </svg>

          {hv && (
            <div
              className="pointer-events-none absolute top-2 z-10 w-44 rounded-lg border border-line bg-bg/95 p-2.5 font-mono text-[10.5px] shadow-lg backdrop-blur"
              style={hover! > HOURS / 2 ? { left: `${(x(hv.h) / W) * 100 - 2}%`, transform: "translateX(-100%)" } : { left: `${(x(hv.h) / W) * 100 + 2}%` }}
            >
              <p className="mb-1.5 text-fg">
                Hour {hv.h} {hv.gridDown && <span className="text-heat">· outage</span>}
              </p>
              <p className="flex justify-between text-muted">
                demand <span className="text-fg">{fmt(hv.demand, 1)}</span>
              </p>
              {SERIES.filter((s) => (hv[s.key] as number) > 0.05).map((s) => (
                <p key={s.key} className="flex justify-between text-muted">
                  <span>
                    <span className="mr-1 inline-block h-2 w-2 rounded-sm align-middle" style={{ background: s.color }} />
                    {s.label.toLowerCase()}
                  </span>
                  <span className="text-fg">{fmt(hv[s.key] as number, 1)}</span>
                </p>
              ))}
              {config.battery > 0 && (
                <p className="mt-1 flex justify-between border-t border-line pt-1 text-muted">
                  battery <span className="text-fg">{fmt(hv.soc * 100)}%</span>
                </p>
              )}
              {config.hydrogen && (
                <p className="flex justify-between text-muted">
                  H₂ tank <span className="text-fg">{fmt(hv.h2 * 100)}%</span>
                </p>
              )}
            </div>
          )}
        </div>

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-muted" aria-label="Chart legend">
          {SERIES.map((s) => (
            <li key={s.key} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} aria-hidden="true" />
              {s.label}
            </li>
          ))}
          <li className="flex items-center gap-1.5">
            <span className="w-3 border-t-[1.5px] border-dashed border-fg" aria-hidden="true" /> Demand (MW)
          </li>
          <li className="flex items-center gap-1.5">
            <span className="w-3 border-t-[1.5px] border-accent" aria-hidden="true" /> Battery charge
          </li>
          <li className="flex items-center gap-1.5">
            <span className="w-3 border-t-[1.5px] border-h2" aria-hidden="true" /> H₂ level
          </li>
        </ul>
      </div>
    </div>
  );
}
