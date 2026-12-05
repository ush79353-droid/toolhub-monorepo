/**
 * Zombie Invasion — fictional SEIZR daily compartment simulation.
 * Entertainment/education only — not a real epidemiological forecast.
 */

export const MODEL_NOTE =
  'Daily SEIZR compartments: S→E via contacts×transmission×susceptible fraction; E→I via 1/incubation; I→Z via conversion rate; Z removals → R. Deterministic; populations clamped ≥ 0. Fiction only.';

export const DISCLAIMER =
  'Entertainment and education only. Zombies are fiction. Outputs are hypothetical under your assumptions—not real-world forecasts or survival advice.';

export const GUIDANCE_NOTE =
  'Pick a scenario or customize rates, then review daily population curves. Blue = humans, red = zombies.';

export type ScenarioId =
  | 'slow-moving-dead'
  | 'classic'
  | 'fast-infection'
  | 'resistant-humans'
  | 'custom';

export type DurationPreset =
  | '7'
  | '14'
  | '30'
  | '60'
  | '90'
  | '180'
  | '365'
  | 'custom';

export type OutbreakStatus =
  | 'initial'
  | 'early'
  | 'rapid'
  | 'widespread'
  | 'collapse'
  | 'stabilized';

export interface SimParams {
  /** Initial susceptible humans. */
  S0: number;
  /** Initial exposed (incubating). */
  E0: number;
  /** Initial infectious humans. */
  I0: number;
  /** Initial zombies. */
  Z0: number;
  /** Initial resistant / removed humans. */
  R0: number;
  /** Transmission probability per effective contact (0–1). */
  transmissionProb: number;
  /** Effective contacts per zombie per day. */
  contactRate: number;
  /** Days from exposure to infectious (mean). */
  incubationDays: number;
  /** Fraction of infectious converting to zombies per day (0–1). */
  conversionRate: number;
  /** Fraction of zombies removed per day → R (0–1). */
  zombieRemovalRate: number;
  /** Abstract defense factor reducing transmission (0–1). */
  defenseFactor: number;
  /** Optional recovery: fraction of infectious → R per day (0–1). */
  recoveryRate: number;
  /** Simulation length in days. */
  days: number;
}

export interface ScenarioDef {
  id: ScenarioId;
  label: string;
  description: string;
  /** Raw UI defaults before compartment split. */
  humans: number;
  zombies: number;
  infected: number;
  transmissionPct: number;
  contactRate: number;
  incubationDays: number;
  conversionPct: number;
  immunityPct: number;
  zombieRemovalPct: number;
  defensePct: number;
  recoveryPct: number;
  days: number;
}

export const SCENARIOS: readonly ScenarioDef[] = [
  {
    id: 'slow-moving-dead',
    label: 'Slow-Moving Dead',
    description:
      'Slow infection spread, lower contact rate, longer incubation—outbreak unfolds gradually.',
    humans: 8_000_000_000,
    zombies: 10,
    infected: 0,
    transmissionPct: 15,
    contactRate: 0.4,
    incubationDays: 5,
    conversionPct: 20,
    immunityPct: 2,
    zombieRemovalPct: 1,
    defensePct: 10,
    recoveryPct: 0,
    days: 180,
  },
  {
    id: 'classic',
    label: 'Classic Zombie Apocalypse',
    description:
      'Moderate transmission and activity with balanced survival assumptions.',
    humans: 8_000_000_000,
    zombies: 10,
    infected: 50,
    transmissionPct: 35,
    contactRate: 1.2,
    incubationDays: 2,
    conversionPct: 40,
    immunityPct: 1,
    zombieRemovalPct: 0.5,
    defensePct: 5,
    recoveryPct: 0,
    days: 90,
  },
  {
    id: 'fast-infection',
    label: 'Fast Infection Outbreak',
    description:
      'High transmission, short incubation, rapid conversion—expect fast escalation.',
    humans: 8_000_000_000,
    zombies: 100,
    infected: 500,
    transmissionPct: 70,
    contactRate: 2.5,
    incubationDays: 1,
    conversionPct: 70,
    immunityPct: 0.5,
    zombieRemovalPct: 0.2,
    defensePct: 2,
    recoveryPct: 0,
    days: 60,
  },
  {
    id: 'resistant-humans',
    label: 'Highly Resistant Humans',
    description:
      'Higher immunity and defense, lower effective transmission—slower human decline.',
    humans: 8_000_000_000,
    zombies: 50,
    infected: 20,
    transmissionPct: 20,
    contactRate: 0.8,
    incubationDays: 3,
    conversionPct: 25,
    immunityPct: 25,
    zombieRemovalPct: 2,
    defensePct: 40,
    recoveryPct: 5,
    days: 120,
  },
  {
    id: 'custom',
    label: 'Custom Scenario',
    description: 'Configure every simulation parameter manually.',
    humans: 8_000_000_000,
    zombies: 10,
    infected: 0,
    transmissionPct: 30,
    contactRate: 1,
    incubationDays: 2,
    conversionPct: 35,
    immunityPct: 1,
    zombieRemovalPct: 0.5,
    defensePct: 5,
    recoveryPct: 0,
    days: 90,
  },
];

export const DURATION_PRESETS: readonly {
  value: DurationPreset;
  label: string;
  days: number | null;
}[] = [
  { value: '7', label: '7 days', days: 7 },
  { value: '14', label: '14 days', days: 14 },
  { value: '30', label: '30 days', days: 30 },
  { value: '60', label: '60 days', days: 60 },
  { value: '90', label: '90 days', days: 90 },
  { value: '180', label: '180 days', days: 180 },
  { value: '365', label: '365 days', days: 365 },
  { value: 'custom', label: 'Custom', days: null },
];

export interface ZombieInvasionInput {
  scenarioId: ScenarioId;
  humans: string;
  zombies: string;
  infected: string;
  transmissionPct: string;
  contactRate: string;
  incubationDays: string;
  conversionPct: string;
  immunityPct: string;
  zombieRemovalPct: string;
  /** Activity level scales contact rate (0–200%). */
  activityPct: string;
  /** Infection efficiency scales transmission (0–100%). */
  efficiencyPct: string;
  defensePct: string;
  recoveryPct: string;
  durationPreset: DurationPreset;
  customDays: string;
  startDate: string;
}

export interface DayPoint {
  day: number;
  S: number;
  E: number;
  I: number;
  Z: number;
  R: number;
  humans: number;
  zombies: number;
  ratio: number | null;
  newInfections: number;
  newConversions: number;
  total: number;
}

export interface ZombieInvasionResult {
  scenarioId: ScenarioId;
  scenarioLabel: string;
  scenarioDescription: string;
  params: SimParams;
  points: DayPoint[];
  chartPoints: DayPoint[];
  initialHumans: number;
  initialZombies: number;
  finalHumans: number;
  finalZombies: number;
  finalS: number;
  finalE: number;
  finalI: number;
  finalR: number;
  deltaHumans: number;
  deltaZombies: number;
  humanPctRemaining: number;
  zombieGrowthPct: number | null;
  finalRatio: number | null;
  totalInfections: number;
  totalConversions: number;
  peakZombies: number;
  peakZombieDay: number;
  status: OutbreakStatus;
  statusLabel: string;
  conservationOk: boolean;
  maxConservationDrift: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ZombieFieldErrors = {
  form?: string;
  humans?: string;
  zombies?: string;
  infected?: string;
  transmissionPct?: string;
  contactRate?: string;
  incubationDays?: string;
  conversionPct?: string;
  immunityPct?: string;
  zombieRemovalPct?: string;
  activityPct?: string;
  efficiencyPct?: string;
  defensePct?: string;
  recoveryPct?: string;
  customDays?: string;
};

export function scenarioById(id: ScenarioId): ScenarioDef {
  return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[1]!;
}

export function durationPresetForDays(days: number): DurationPreset {
  const match = DURATION_PRESETS.find((d) => d.days === days);
  return match?.value ?? 'custom';
}

export function createEmptyInput(
  scenarioId: ScenarioId = 'classic'
): ZombieInvasionInput {
  const s = scenarioById(scenarioId);
  return {
    scenarioId,
    humans: String(s.humans),
    zombies: String(s.zombies),
    infected: String(s.infected),
    transmissionPct: String(s.transmissionPct),
    contactRate: String(s.contactRate),
    incubationDays: String(s.incubationDays),
    conversionPct: String(s.conversionPct),
    immunityPct: String(s.immunityPct),
    zombieRemovalPct: String(s.zombieRemovalPct),
    activityPct: '100',
    efficiencyPct: '100',
    defensePct: String(s.defensePct),
    recoveryPct: String(s.recoveryPct),
    durationPreset: durationPresetForDays(s.days),
    customDays: String(s.days),
    startDate: '',
  };
}

export function createBlankInput(): ZombieInvasionInput {
  return {
    scenarioId: 'custom',
    humans: '',
    zombies: '',
    infected: '',
    transmissionPct: '',
    contactRate: '',
    incubationDays: '',
    conversionPct: '',
    immunityPct: '',
    zombieRemovalPct: '',
    activityPct: '',
    efficiencyPct: '',
    defensePct: '',
    recoveryPct: '',
    durationPreset: 'custom',
    customDays: '',
    startDate: '',
  };
}
