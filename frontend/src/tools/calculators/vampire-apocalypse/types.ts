/**
 * Vampire Apocalypse — hypothetical Lotka–Volterra humans vs vampires (RK4).
 * Fiction/education only — not a real outbreak forecast.
 */

export const MODEL_NOTE =
  'RK4 integration of dH/dt = rₕH(1−H/K)−aHV and dV/dt = bHV−dV (K optional). Populations clamped ≥ 0. Hypothetical fiction—not scientific prediction.';

export const DISCLAIMER =
  'Entertainment and education only. Vampires are folklore/fiction. Outputs are not real-world forecasts.';

export const GUIDANCE_NOTE =
  'Pick a scenario or customize rates, then review population curves and statistics. Blue = humans, red = vampires.';

export type ScenarioId =
  | 'working-for-the-night'
  | 'vampire-outbreak'
  | 'rapid-expansion'
  | 'slow-expansion'
  | 'custom';

export interface SimParams {
  H0: number;
  V0: number;
  /** Human intrinsic growth rate (1/year). */
  rH: number;
  /** Vampire–human interaction / attack coefficient. */
  a: number;
  /** Vampire recruitment coefficient (often ≈ a × conversion). */
  b: number;
  /** Vampire mortality rate (1/year). */
  d: number;
  /** Optional carrying capacity; Infinity disables logistic term. */
  K: number;
  /** Simulation length in years. */
  years: number;
}

export interface ScenarioDef {
  id: ScenarioId;
  label: string;
  description: string;
  params: SimParams;
  /** Conversion probability shown in UI (0–1); b = a × convert for presets. */
  convertProb: number;
}

export const SCENARIOS: readonly ScenarioDef[] = [
  {
    id: 'working-for-the-night',
    label: 'Working for the Night',
    description:
      'Low aggression and higher vampire attrition—humans may hold or recover depending on rates.',
    convertProb: 0.4,
    params: {
      H0: 8_000_000_000,
      V0: 50,
      rH: 0.01,
      a: 8e-12,
      b: 8e-12 * 0.4,
      d: 0.15,
      K: Number.POSITIVE_INFINITY,
      years: 80,
    },
  },
  {
    id: 'vampire-outbreak',
    label: 'Vampire Outbreak',
    description:
      'Inspired by classic outbreak fiction: few vampires, high conversion, rapid human decline.',
    convertProb: 1,
    params: {
      H0: 1_650_000_000,
      V0: 1,
      rH: 0.01,
      a: 5e-9,
      b: 5e-9,
      d: 0.02,
      K: Number.POSITIVE_INFINITY,
      years: 5,
    },
  },
  {
    id: 'rapid-expansion',
    label: 'Rapid Vampire Expansion',
    description:
      'Modern world population with aggressive conversion—expect fast vampire growth.',
    convertProb: 0.9,
    params: {
      H0: 8_000_000_000,
      V0: 100,
      rH: 0.01,
      a: 3e-9,
      b: 3e-9 * 0.9,
      d: 0.03,
      K: Number.POSITIVE_INFINITY,
      years: 8,
    },
  },
  {
    id: 'slow-expansion',
    label: 'Slow Vampire Expansion',
    description:
      'Sparse attacks and moderate conversion—dynamics unfold over decades.',
    convertProb: 0.5,
    params: {
      H0: 8_000_000_000,
      V0: 200,
      rH: 0.01,
      a: 2e-11,
      b: 2e-11 * 0.5,
      d: 0.08,
      K: Number.POSITIVE_INFINITY,
      years: 120,
    },
  },
  {
    id: 'custom',
    label: 'Custom Scenario',
    description: 'Enter your own populations, rates, and duration.',
    convertProb: 0.5,
    params: {
      H0: 8_000_000_000,
      V0: 100,
      rH: 0.01,
      a: 1e-10,
      b: 5e-11,
      d: 0.05,
      K: Number.POSITIVE_INFINITY,
      years: 50,
    },
  },
];

export interface VampireApocalypseInput {
  scenarioId: ScenarioId;
  H0: string;
  V0: string;
  humanGrowthPercent: string;
  convertPercent: string;
  /** Interaction strength scale (scientific notation friendly). */
  interactionA: string;
  vampireMortalityPercent: string;
  years: string;
  useCarryingCapacity: boolean;
  carryingCapacity: string;
}

export interface SimPoint {
  t: number;
  H: number;
  V: number;
}

export interface VampireApocalypseResult {
  scenarioId: ScenarioId;
  scenarioLabel: string;
  scenarioDescription: string;
  params: SimParams;
  points: SimPoint[];
  chartPoints: SimPoint[];
  initialH: number;
  initialV: number;
  finalH: number;
  finalV: number;
  deltaH: number;
  deltaV: number;
  peakV: number;
  peakVYear: number;
  crossoverYear: number | null;
  humanExtinctYear: number | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type VampireFieldErrors = {
  form?: string;
  H0?: string;
  V0?: string;
  humanGrowthPercent?: string;
  convertPercent?: string;
  interactionA?: string;
  vampireMortalityPercent?: string;
  years?: string;
  carryingCapacity?: string;
};

export function scenarioById(id: ScenarioId): ScenarioDef {
  return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[1]!;
}

export function createEmptyInput(
  scenarioId: ScenarioId = 'vampire-outbreak'
): VampireApocalypseInput {
  const s = scenarioById(scenarioId);
  return {
    scenarioId,
    H0: String(s.params.H0),
    V0: String(s.params.V0),
    humanGrowthPercent: String(s.params.rH * 100),
    convertPercent: String(s.convertProb * 100),
    interactionA: String(s.params.a),
    vampireMortalityPercent: String(s.params.d * 100),
    years: String(s.params.years),
    useCarryingCapacity: Number.isFinite(s.params.K),
    carryingCapacity: Number.isFinite(s.params.K)
      ? String(s.params.K)
      : String(s.params.H0),
  };
}

export function createBlankInput(): VampireApocalypseInput {
  return {
    scenarioId: 'custom',
    H0: '',
    V0: '',
    humanGrowthPercent: '',
    convertPercent: '',
    interactionA: '',
    vampireMortalityPercent: '',
    years: '',
    useCarryingCapacity: false,
    carryingCapacity: '',
  };
}
