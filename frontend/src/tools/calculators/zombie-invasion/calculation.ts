import {
  DISCLAIMER,
  MODEL_NOTE,
  scenarioById,
  type DayPoint,
  type OutbreakStatus,
  type ScenarioId,
  type SimParams,
  type ZombieInvasionResult,
} from './types';

export function clampPop(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

export function clamp01(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.min(1, Math.max(0, n));
}

/**
 * Split initial humans into S / E / I / R.
 * Infected start in E (incubating); immunity goes to R.
 * Remaining healthy → S. No double-counting.
 */
export function initializePopulationCompartments(args: {
  humans: number;
  zombies: number;
  infected: number;
  immunityPct: number;
}): { S0: number; E0: number; I0: number; Z0: number; R0: number } {
  const humans = clampPop(args.humans);
  const zombies = clampPop(args.zombies);
  const infected = Math.min(clampPop(args.infected), humans);
  const immunity = clamp01(args.immunityPct / 100);
  let R0 = Math.min(humans - infected, Math.floor(humans * immunity));
  if (R0 < 0) R0 = 0;
  const E0 = infected;
  const I0 = 0;
  const S0 = clampPop(humans - E0 - R0);
  return { S0, E0, I0, Z0: zombies, R0 };
}

export function calculateEffectiveContacts(
  Z: number,
  contactRate: number
): number {
  return clampPop(Z) * Math.max(0, contactRate);
}

/**
 * New infections = contacts × transmission × S/(S+E+I) × (1−defense).
 * Capped at available S. Deterministic — no RNG.
 */
export function calculateNewInfections(args: {
  S: number;
  E: number;
  I: number;
  Z: number;
  transmissionProb: number;
  contactRate: number;
  defenseFactor: number;
}): number {
  const living = args.S + args.E + args.I;
  if (living <= 0 || args.S <= 0 || args.Z <= 0) return 0;
  const contacts = calculateEffectiveContacts(args.Z, args.contactRate);
  const susceptibleFraction = args.S / living;
  const raw =
    contacts *
    clamp01(args.transmissionProb) *
    susceptibleFraction *
    (1 - clamp01(args.defenseFactor));
  return Math.min(args.S, clampPop(raw));
}

/** Exposed → infectious: roughly 1/incubationDays of E per day. */
export function calculateExposedProgression(
  E: number,
  incubationDays: number
): number {
  if (E <= 0) return 0;
  const days = Math.max(incubationDays, 1e-9);
  return Math.min(E, E / days);
}

/** Infectious → zombies. */
export function calculateZombieConversions(
  I: number,
  conversionRate: number
): number {
  if (I <= 0) return 0;
  return Math.min(I, I * clamp01(conversionRate));
}

export function calculateZombieRemovals(
  Z: number,
  removalRate: number
): number {
  if (Z <= 0) return 0;
  return Math.min(Z, Z * clamp01(removalRate));
}

export function calculateZombieHumanRatio(
  zombies: number,
  humans: number
): number | null {
  if (!Number.isFinite(zombies) || !Number.isFinite(humans)) return null;
  if (humans <= 0) return null;
  return zombies / humans;
}

export function calculatePopulationSurvival(
  remainingHumans: number,
  initialHumans: number
): number {
  if (initialHumans <= 0) return remainingHumans <= 0 ? 0 : 100;
  return (clampPop(remainingHumans) / initialHumans) * 100;
}

/**
 * Outbreak status from zombie share of (humans+zombies) and human survival.
 * Fictional labels only.
 */
export function classifyOutbreakStatus(
  points: DayPoint[],
  initialHumans: number
): { status: OutbreakStatus; label: string } {
  if (points.length === 0) {
    return { status: 'initial', label: 'Initial Outbreak' };
  }
  const last = points[points.length - 1]!;
  const first = points[0]!;
  const humans = last.humans;
  const zShare =
    last.zombies + humans > 0
      ? last.zombies / (last.zombies + humans)
      : last.zombies > 0
        ? 1
        : 0;
  const survival = calculatePopulationSurvival(humans, initialHumans);

  if (humans <= 0 || survival < 1) {
    return { status: 'collapse', label: 'Population Collapse' };
  }
  if (zShare >= 0.5) {
    return { status: 'widespread', label: 'Widespread Infection' };
  }
  if (zShare >= 0.15 || last.zombies > first.zombies * 100) {
    return { status: 'rapid', label: 'Rapid Expansion' };
  }
  // Stabilized: low growth late in run
  if (points.length >= 7) {
    const prev = points[Math.max(0, points.length - 8)]!;
    const zGrowth =
      prev.zombies > 0
        ? (last.zombies - prev.zombies) / prev.zombies
        : last.zombies > 0
          ? 1
          : 0;
    if (Math.abs(zGrowth) < 0.02 && zShare < 0.05) {
      return { status: 'stabilized', label: 'Stabilized Scenario' };
    }
  }
  if (last.day <= 3 || zShare < 0.01) {
    return { status: 'initial', label: 'Initial Outbreak' };
  }
  return { status: 'early', label: 'Early Spread' };
}

function snapshot(
  day: number,
  S: number,
  E: number,
  I: number,
  Z: number,
  R: number,
  newInfections: number,
  newConversions: number
): DayPoint {
  const humans = S + E + I;
  const total = S + E + I + Z + R;
  return {
    day,
    S,
    E,
    I,
    Z,
    R,
    humans,
    zombies: Z,
    ratio: calculateZombieHumanRatio(Z, humans),
    newInfections,
    newConversions,
    total,
  };
}

/**
 * Deterministic daily SEIZR simulation.
 * Transfers: S→E (infection), E→I (incubation), I→Z (conversion),
 * I→R (recovery), Z→R (zombie removal). Closed population.
 */
export function simulateZombieOutbreak(params: SimParams): {
  points: DayPoint[];
  maxConservationDrift: number;
} {
  const days = Math.min(Math.max(Math.floor(params.days), 0), 3650);
  let S = clampPop(params.S0);
  let E = clampPop(params.E0);
  let I = clampPop(params.I0);
  let Z = clampPop(params.Z0);
  let R = clampPop(params.R0);
  const N0 = S + E + I + Z + R;

  const points: DayPoint[] = [
    snapshot(0, S, E, I, Z, R, 0, 0),
  ];
  let maxDrift = 0;

  for (let d = 1; d <= days; d++) {
    const newInfections = calculateNewInfections({
      S,
      E,
      I,
      Z,
      transmissionProb: params.transmissionProb,
      contactRate: params.contactRate,
      defenseFactor: params.defenseFactor,
    });
    S = clampPop(S - newInfections);
    E = clampPop(E + newInfections);

    const eToI = calculateExposedProgression(E, params.incubationDays);
    E = clampPop(E - eToI);
    I = clampPop(I + eToI);

    const conversions = calculateZombieConversions(I, params.conversionRate);
    I = clampPop(I - conversions);
    Z = clampPop(Z + conversions);

    const recoveries =
      I > 0 ? Math.min(I, I * clamp01(params.recoveryRate)) : 0;
    I = clampPop(I - recoveries);
    R = clampPop(R + recoveries);

    const removals = calculateZombieRemovals(Z, params.zombieRemovalRate);
    Z = clampPop(Z - removals);
    R = clampPop(R + removals);

    const total = S + E + I + Z + R;
    maxDrift = Math.max(maxDrift, Math.abs(total - N0));

    points.push(
      snapshot(d, S, E, I, Z, R, newInfections, conversions)
    );

    if (S + E + I === 0 && Z === 0) break;
  }

  return { points, maxConservationDrift: maxDrift };
}

/** Downsample for charts (~≤240 points). */
export function downsamplePoints(
  points: DayPoint[],
  maxPoints = 240
): DayPoint[] {
  if (points.length <= maxPoints) return points;
  const out: DayPoint[] = [];
  const step = (points.length - 1) / (maxPoints - 1);
  for (let i = 0; i < maxPoints; i++) {
    out.push(points[Math.round(i * step)]!);
  }
  return out;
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

export function formatRatio(r: number | null): string {
  if (r == null || !Number.isFinite(r)) return 'n/a (no surviving humans)';
  if (r >= 1000) return `${r.toFixed(0)} : 1`;
  if (r >= 10) return `${r.toFixed(1)} : 1`;
  if (r >= 1) return `${r.toFixed(2)} : 1`;
  if (r <= 0) return '0 : 1';
  return `1 : ${(1 / r).toFixed(2)}`;
}

export function formatPct(n: number): string {
  if (!Number.isFinite(n)) return '—';
  return `${n.toFixed(1)}%`;
}

export function buildParamsFromUi(args: {
  humans: number;
  zombies: number;
  infected: number;
  transmissionPct: number;
  contactRate: number;
  incubationDays: number;
  conversionPct: number;
  immunityPct: number;
  zombieRemovalPct: number;
  activityPct: number;
  efficiencyPct: number;
  defensePct: number;
  recoveryPct: number;
  days: number;
}): SimParams {
  const comps = initializePopulationCompartments({
    humans: args.humans,
    zombies: args.zombies,
    infected: args.infected,
    immunityPct: args.immunityPct,
  });
  const activity = Math.max(0, args.activityPct) / 100;
  const efficiency = clamp01(args.efficiencyPct / 100);
  return {
    ...comps,
    transmissionProb: clamp01(args.transmissionPct / 100) * efficiency,
    contactRate: Math.max(0, args.contactRate) * activity,
    incubationDays: Math.max(0.1, args.incubationDays),
    conversionRate: clamp01(args.conversionPct / 100),
    zombieRemovalRate: clamp01(args.zombieRemovalPct / 100),
    defenseFactor: clamp01(args.defensePct / 100),
    recoveryRate: clamp01(args.recoveryPct / 100),
    days: args.days,
  };
}

export function compareOutbreakScenarios(
  results: ZombieInvasionResult[]
): {
  scenarioId: ScenarioId;
  label: string;
  finalHumans: number;
  finalZombies: number;
  ratio: number | null;
  days: number;
}[] {
  return results.map((r) => ({
    scenarioId: r.scenarioId,
    label: r.scenarioLabel,
    finalHumans: r.finalHumans,
    finalZombies: r.finalZombies,
    ratio: r.finalRatio,
    days: r.params.days,
  }));
}

export function generateZombieResult(args: {
  scenarioId: ScenarioId;
  params: SimParams;
  initialHumans: number;
  initialZombies: number;
}): ZombieInvasionResult {
  const scenario = scenarioById(args.scenarioId);
  const { points, maxConservationDrift } = simulateZombieOutbreak(args.params);
  const chartPoints = downsamplePoints(points);
  const first = points[0]!;
  const last = points[points.length - 1]!;

  let peakZombies = first.Z;
  let peakZombieDay = 0;
  let totalInfections = 0;
  let totalConversions = 0;
  for (const p of points) {
    if (p.Z > peakZombies) {
      peakZombies = p.Z;
      peakZombieDay = p.day;
    }
    totalInfections += p.newInfections;
    totalConversions += p.newConversions;
  }

  const { status, label: statusLabel } = classifyOutbreakStatus(
    points,
    args.initialHumans
  );

  const humanPctRemaining = calculatePopulationSurvival(
    last.humans,
    args.initialHumans
  );
  const zombieGrowthPct =
    args.initialZombies > 0
      ? ((last.Z - args.initialZombies) / args.initialZombies) * 100
      : last.Z > 0
        ? null
        : 0;

  const summaryText = [
    `${scenario.label}: day ${last.day}`,
    `humans ${formatPopulation(last.humans)} (${formatPct(humanPctRemaining)} remaining)`,
    `zombies ${formatPopulation(last.Z)}`,
    `ratio ${formatRatio(last.ratio)}`,
    `status ${statusLabel}`,
    '(fictional SEIZR simulation)',
  ].join(' · ');

  return {
    scenarioId: args.scenarioId,
    scenarioLabel: scenario.label,
    scenarioDescription: scenario.description,
    params: args.params,
    points,
    chartPoints,
    initialHumans: args.initialHumans,
    initialZombies: args.initialZombies,
    finalHumans: last.humans,
    finalZombies: last.Z,
    finalS: last.S,
    finalE: last.E,
    finalI: last.I,
    finalR: last.R,
    deltaHumans: last.humans - first.humans,
    deltaZombies: last.Z - first.Z,
    humanPctRemaining,
    zombieGrowthPct,
    finalRatio: last.ratio,
    totalInfections,
    totalConversions,
    peakZombies,
    peakZombieDay,
    status,
    statusLabel,
    conservationOk: maxConservationDrift < 1e-3 * Math.max(args.initialHumans + args.initialZombies, 1) || maxConservationDrift < 1,
    maxConservationDrift,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ZombieInvasionResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
