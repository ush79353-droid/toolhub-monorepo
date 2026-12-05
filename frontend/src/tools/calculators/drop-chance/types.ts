/**
 * Drop Chance Calculator — P(≥1) = 1 − (1−p)^n for independent attempts.
 */

export type ChanceMode = 'percent' | 'one-in-n';

export const MODEL_NOTE =
  'Assumes independent Bernoulli attempts. P(at least one) = 1 − (1−p)^n. Expected drops = n×p (average, not a guarantee). Required attempts for a target use n = ⌈ln(1−T)/ln(1−p)⌉.';

export const DISCLAIMER =
  'Probability model only—not a guarantee of drops. Game loot tables, pity systems, and version rules may differ. Hypothetical game examples are illustrative.';

export const GUIDANCE_NOTE =
  'Enter the per-attempt drop chance (percent or 1-in-N), then the number of runs to see the cumulative chance of getting the item at least once.';

export interface DropChanceInput {
  chanceMode: ChanceMode;
  percent: string;
  oneInN: string;
  runs: string;
  targetPercent: string;
}

export interface DropChanceResult {
  p: number;
  q: number;
  runs: number;
  chanceMode: ChanceMode;
  percentDisplay: number;
  oneInNDisplay: number | null;
  noDropProbability: number;
  atLeastOneProbability: number;
  exactlyOneProbability: number;
  expectedDrops: number;
  targetPercent: number | null;
  requiredRuns: number | null;
  requiredRunsMeetsTarget: boolean | null;
  explanation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type DcFieldErrors = {
  form?: string;
  percent?: string;
  oneInN?: string;
  runs?: string;
  targetPercent?: string;
};

/** Defaults: 1% / 100 runs → ~63.40%; target 50% → 69. */
export function createEmptyInput(): DropChanceInput {
  return {
    chanceMode: 'percent',
    percent: '1',
    oneInN: '100',
    runs: '100',
    targetPercent: '50',
  };
}

export function createBlankInput(): DropChanceInput {
  return {
    chanceMode: 'percent',
    percent: '',
    oneInN: '',
    runs: '',
    targetPercent: '',
  };
}
