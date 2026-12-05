export type StrategyMode = 'optimal' | 'customPercent' | 'customCount';

export const STRATEGY_OPTIONS: readonly {
  value: StrategyMode;
  label: string;
}[] = [
  { value: 'optimal', label: 'Automatic optimal (≈1/e rule)' },
  { value: 'customPercent', label: 'Custom rejection percentage' },
  { value: 'customCount', label: 'Custom rejection count' },
];

export const MODEL_NOTE =
  'Classic secretary / optimal-stopping model: reject the first r candidates, then take the first later candidate better than all seen so far. Probability is of selecting the single overall-best in a random permutation—not relationship success.';

export const DISCLAIMER =
  'Mathematical analogy only. People are not rankable objects, mutual choice matters, and there is usually no fixed known pool. This tool does not predict love, compatibility, or dating outcomes.';

export const GUIDANCE_NOTE =
  'Enter how many potential partners you model in the pool. Choose the optimal ≈37% exploration rule or a custom rejection threshold. Results update from the exact finite-n formula.';

export interface DatingTheoryInput {
  candidates: string;
  strategy: StrategyMode;
  /** Used when strategy = customPercent (0–100). Screenshot default 12. */
  rejectPercent: string;
  /** Used when strategy = customCount. */
  rejectCount: string;
  oddsOpen: boolean;
  compareOpen: boolean;
}

export interface DatingTheoryResult {
  n: number;
  rejectCount: number;
  selectionStart: number;
  rejectPercent: number;
  probability: number;
  probabilityPercent: number;
  optimalRejectCount: number;
  optimalProbability: number;
  optimalProbabilityPercent: number;
  asymptoticPercent: number;
  probabilityDifferencePp: number;
  vsOptimalLabel: string;
  vsAsymptoticPp: number;
  strategyLabel: string;
  selectionRule: string;
  modelNote: string;
  disclaimer: string;
}

export type DatingTheoryFieldErrors = {
  form?: string;
  candidates?: string;
  rejectPercent?: string;
  rejectCount?: string;
};

export function createEmptyInput(): DatingTheoryInput {
  return {
    candidates: '5',
    strategy: 'optimal',
    rejectPercent: '12',
    rejectCount: '1',
    oddsOpen: true,
    compareOpen: false,
  };
}

export function createBlankInput(): DatingTheoryInput {
  return createEmptyInput();
}
