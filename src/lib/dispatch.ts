/**
 * A deliberately small, illustrative hourly dispatch model.
 *
 * It follows the dispatch order described in the RHES paper (surplus charges storage;
 * deficits are met by battery, then hydrogen, then grid) but uses synthetic profiles and
 * round numbers. It is a teaching toy, not the research simulator.
 */

export type Config = {
  solar: number; // MW peak
  wind: number; // MW rated
  nuclear: number; // MW constant
  battery: number; // MWh capacity (power limit = capacity / 4)
  hydrogen: boolean; // electrolyzer + tank + fuel cell available
  outage: boolean; // grid unavailable for one full day
};

export type Hour = {
  h: number;
  demand: number;
  solar: number;
  wind: number;
  nuclear: number;
  batteryOut: number;
  fuelCell: number;
  grid: number;
  unmet: number;
  curtailed: number;
  soc: number; // battery state of charge, 0..1
  h2: number; // hydrogen tank level, 0..1
  gridDown: boolean;
};

export type Summary = {
  demand: number;
  unmet: number;
  unmetPct: number;
  grid: number;
  curtailed: number;
  selfSufficiency: number;
  outageUnmetPct: number;
};

export const HOURS = 72;
export const OUTAGE = { from: 30, to: 54 } as const;

const BATTERY_EFF = 0.92; // one-way
const ELY_POWER = 25; // MW electrolyzer input limit
const ELY_EFF = 0.65;
const FC_POWER = 22; // MW fuel cell output limit
const FC_EFF = 0.55;
const H2_CAP = 400; // MWh (as stored hydrogen energy)

// Deterministic pseudo-random so the chart is stable between renders.
function noise(i: number) {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function demandAt(h: number) {
  const t = h % 24;
  const morning = Math.exp(-((t - 8) ** 2) / 6);
  const evening = Math.exp(-((t - 19) ** 2) / 8);
  return 22 + 9 * morning + 13 * evening + 2 * noise(h);
}

export function solarAt(h: number, peak: number) {
  const t = h % 24;
  const day = Math.max(0, Math.sin(((t - 6) / 13) * Math.PI));
  const cloud = h >= 24 && h < 48 ? 0.45 : 1; // overcast second day
  return peak * day * cloud;
}

export function windAt(h: number, rated: number) {
  const base = 0.35 + 0.25 * Math.sin(h / 9 + 1) + 0.2 * Math.sin(h / 3.7);
  return rated * Math.min(1, Math.max(0, base + 0.15 * (noise(h + 100) - 0.5)));
}

export function simulate(c: Config): { hours: Hour[]; summary: Summary } {
  const batPower = c.battery / 4;
  let soc = c.battery * 0.5;
  let tank = c.hydrogen ? H2_CAP * 0.5 : 0;
  const hours: Hour[] = [];

  for (let h = 0; h < HOURS; h++) {
    const demand = demandAt(h);
    const solar = solarAt(h, c.solar);
    const wind = windAt(h, c.wind);
    const nuclear = c.nuclear;
    const gridDown = c.outage && h >= OUTAGE.from && h < OUTAGE.to;

    let net = solar + wind + nuclear - demand;
    let batteryOut = 0;
    let fuelCell = 0;
    let grid = 0;
    let unmet = 0;
    let curtailed = 0;

    if (net >= 0) {
      // Surplus: battery first, then electrolyzer, then curtail.
      const charge = Math.min(net, batPower, (c.battery - soc) / BATTERY_EFF);
      soc += charge * BATTERY_EFF;
      net -= charge;
      if (c.hydrogen) {
        const ely = Math.min(net, ELY_POWER, (H2_CAP - tank) / ELY_EFF);
        tank += ely * ELY_EFF;
        net -= ely;
      }
      curtailed = net;
    } else {
      let deficit = -net;
      // Deficit: battery, then fuel cell, then grid.
      const dis = Math.min(deficit, batPower, soc * BATTERY_EFF);
      soc -= dis / BATTERY_EFF;
      batteryOut = dis;
      deficit -= dis;
      if (c.hydrogen && deficit > 0) {
        const fc = Math.min(deficit, FC_POWER, tank * FC_EFF);
        tank -= fc / FC_EFF;
        fuelCell = fc;
        deficit -= fc;
      }
      if (!gridDown && deficit > 0) {
        grid = deficit;
        deficit = 0;
      }
      unmet = deficit;
    }

    hours.push({
      h,
      demand,
      solar: Math.min(solar, demand),
      wind: Math.min(wind, Math.max(0, demand - Math.min(solar, demand))),
      nuclear: Math.min(nuclear, Math.max(0, demand - Math.min(solar + wind, demand))),
      batteryOut,
      fuelCell,
      grid,
      unmet,
      curtailed,
      soc: c.battery ? soc / c.battery : 0,
      h2: c.hydrogen ? tank / H2_CAP : 0,
      gridDown,
    });
  }

  const sum = (f: (x: Hour) => number, list = hours) => list.reduce((a, x) => a + f(x), 0);
  const demand = sum((x) => x.demand);
  const unmet = sum((x) => x.unmet);
  const grid = sum((x) => x.grid);
  const outageHours = hours.filter((x) => x.gridDown);
  const outageDemand = sum((x) => x.demand, outageHours);

  return {
    hours,
    summary: {
      demand,
      unmet,
      unmetPct: (unmet / demand) * 100,
      grid,
      curtailed: sum((x) => x.curtailed),
      selfSufficiency: ((demand - grid - unmet) / demand) * 100,
      outageUnmetPct: outageDemand ? (sum((x) => x.unmet, outageHours) / outageDemand) * 100 : 0,
    },
  };
}

export const PRESETS: { name: string; note: string; config: Config }[] = [
  {
    name: "Grid-backed",
    note: "Modest renewables leaning on the grid. Fine until the grid goes away.",
    config: { solar: 25, wind: 12, nuclear: 0, battery: 20, hydrogen: false, outage: false },
  },
  {
    name: "Outage, battery only",
    note: "A day-long grid outage on an overcast day. The battery runs dry overnight.",
    config: { solar: 25, wind: 12, nuclear: 0, battery: 20, hydrogen: false, outage: true },
  },
  {
    name: "Outage, hybrid",
    note: "Same outage with more generation, a larger battery, and hydrogen. Long-duration storage covers the gap.",
    config: { solar: 45, wind: 25, nuclear: 10, battery: 60, hydrogen: true, outage: true },
  },
];
