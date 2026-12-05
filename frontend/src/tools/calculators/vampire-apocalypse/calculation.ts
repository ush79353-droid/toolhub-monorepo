import {
  DISCLAIMER,
  MODEL_NOTE,
  scenarioById,
  type ScenarioId,
  type SimParams,
  type SimPoint,
  type VampireApocalypseResult,
} from './types';

function clampPop(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

/** Lotka–Volterra–inspired derivatives (years). */
export function lotkaVolterraDeriv(
  H: number,
  V: number,
  p: SimParams
): { dH: number; dV: number } {
  const h = clampPop(H);
  const v = clampPop(V);
  const logistic =
    Number.isFinite(p.K) && p.K > 0 ? 1 - h / p.K : 1;
  const dH = p.rH * h * logistic - p.a * h * v;
  const dV = p.b * h * v - p.d * v;
  return { dH, dV };
}

function rk4Step(
  H: number,
  V: number,
  dt: number,
  p: SimParams
): { H: number; V: number } {
  const k1 = lotkaVolterraDeriv(H, V, p);
  const k2 = lotkaVolterraDeriv(
    H + 0.5 * dt * k1.dH,
    V + 0.5 * dt * k1.dV,
    p
  );
  const k3 = lotkaVolterraDeriv(
    H + 0.5 * dt * k2.dH,
    V + 0.5 * dt * k2.dV,
    p
  );
  const k4 = lotkaVolterraDeriv(H + dt * k3.dH, V + dt * k3.dV, p);
  return {
    H: clampPop(
      H + (dt / 6) * (k1.dH + 2 * k2.dH + 2 * k3.dH + k4.dH)
    ),
    V: clampPop(
      V + (dt / 6) * (k1.dV + 2 * k2.dV + 2 * k3.dV + k4.dV)
    ),
  };
}

/**
 * Simulate humans vs vampires with RK4.
 * Deterministic for identical params.
 */
export function simulateVampireApocalypse(params: SimParams): SimPoint[] {
  const years = Math.min(Math.max(params.years, 0), 500);
  const dt = years <= 10 ? 0.002 : years <= 50 ? 0.01 : 0.05;
  const steps = Math.max(1, Math.ceil(years / dt));
  const points: SimPoint[] = [{ t: 0, H: clampPop(params.H0), V: clampPop(params.V0) }];

  let H = points[0]!.H;
  let V = points[0]!.V;
  let t = 0;

  for (let i = 0; i < steps; i++) {
    const next = rk4Step(H, V, dt, params);
    H = next.H;
    V = next.V;
    t += dt;
    if (!Number.isFinite(H) || !Number.isFinite(V)) {
      H = 0;
      V = 0;
    }
    points.push({ t, H, V });
    if (H === 0 && V === 0) break;
  }

  // Ensure final sample lands on requested years
  if (points.length > 0) {
    const last = points[points.length - 1]!;
    if (Math.abs(last.t - years) > dt * 0.5 && years > 0) {
      points.push({ t: years, H: last.H, V: last.V });
    }
  }
  return points;
}

/** Downsample for charts (~≤240 points). */
export function generatePopulationChartData(
  points: SimPoint[],
  maxPoints = 240
): SimPoint[] {
  if (points.length <= maxPoints) return points;
  const out: SimPoint[] = [];
  const step = (points.length - 1) / (maxPoints - 1);
  for (let i = 0; i < maxPoints; i++) {
    const idx = Math.round(i * step);
    out.push(points[idx]!);
  }
  return out;
}

export function calculatePopulationCrossover(
  points: SimPoint[]
): number | null {
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]!;
    const cur = points[i]!;
    if (prev.V < prev.H && cur.V >= cur.H) {
      return cur.t;
    }
  }
  return null;
}

export function calculateExtinctionTime(
  points: SimPoint[],
  which: 'H' | 'V',
  threshold = 1
): number | null {
  for (const p of points) {
    const v = which === 'H' ? p.H : p.V;
    if (v <= threshold) return p.t;
  }
  return null;
}

export function formatPopulation(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  if (n >= 1e12) return `${(n / 1e12).toFixed(2)} T`;
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)} B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)} M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(2)} K`;
  if (n >= 10) return n.toFixed(0);
  return n.toFixed(2);
}

export function formatYears(t: number): string {
  if (!Number.isFinite(t)) return '—';
  if (t < 1) return `${(t * 12).toFixed(1)} mo`;
  if (t < 10) return `${t.toFixed(2)} yr`;
  return `${t.toFixed(1)} yr`;
}

export function buildParamsFromUi(args: {
  H0: number;
  V0: number;
  rH: number;
  a: number;
  convertProb: number;
  d: number;
  years: number;
  K: number;
}): SimParams {
  const convert = Math.min(1, Math.max(0, args.convertProb));
  return {
    H0: args.H0,
    V0: args.V0,
    rH: args.rH,
    a: args.a,
    b: args.a * convert,
    d: args.d,
    K: args.K,
    years: args.years,
  };
}

export function generateVampireResult(args: {
  scenarioId: ScenarioId;
  params: SimParams;
}): VampireApocalypseResult {
  const scenario = scenarioById(args.scenarioId);
  const points = simulateVampireApocalypse(args.params);
  const chartPoints = generatePopulationChartData(points);
  const first = points[0]!;
  const last = points[points.length - 1]!;

  let peakV = first.V;
  let peakVYear = 0;
  for (const p of points) {
    if (p.V > peakV) {
      peakV = p.V;
      peakVYear = p.t;
    }
  }

  const crossoverYear = calculatePopulationCrossover(points);
  const humanExtinctYear = calculateExtinctionTime(points, 'H', 1);

  const deltaH = last.H - first.H;
  const deltaV = last.V - first.V;

  let summaryText = scenario.description + ' ';
  if (humanExtinctYear != null) {
    summaryText += `In this run, humans fall to ≤1 around ${formatYears(humanExtinctYear)}. `;
  } else if (deltaH < 0) {
    summaryText += `Humans decline by about ${formatPopulation(Math.abs(deltaH))} over ${formatYears(args.params.years)}. `;
  } else {
    summaryText += `Humans end higher than they started after ${formatYears(args.params.years)}. `;
  }
  if (crossoverYear != null) {
    summaryText += `Vampires first meet or exceed humans near ${formatYears(crossoverYear)}. `;
  } else {
    summaryText += 'No vampire–human crossover occurs in this simulation window. ';
  }
  summaryText +=
    'Fictional model only—adjust parameters to explore other stories.';

  return {
    scenarioId: args.scenarioId,
    scenarioLabel: scenario.label,
    scenarioDescription: scenario.description,
    params: args.params,
    points,
    chartPoints,
    initialH: first.H,
    initialV: first.V,
    finalH: last.H,
    finalV: last.V,
    deltaH,
    deltaV,
    peakV,
    peakVYear,
    crossoverYear,
    humanExtinctYear,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: VampireApocalypseResult,
  pageUrl: string
): string {
  return [
    'Vampire Apocalypse Calculator — Omega Calculators',
    `Scenario: ${result.scenarioLabel}`,
    `Initial H/V: ${formatPopulation(result.initialH)} / ${formatPopulation(result.initialV)}`,
    `Final H/V: ${formatPopulation(result.finalH)} / ${formatPopulation(result.finalV)}`,
    `Duration: ${formatYears(result.params.years)}`,
    result.crossoverYear != null
      ? `Crossover: ~${formatYears(result.crossoverYear)}`
      : 'Crossover: none in window',
    result.summaryText,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
