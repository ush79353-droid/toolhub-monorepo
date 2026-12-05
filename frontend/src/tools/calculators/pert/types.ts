export type PertTimeUnit = 'minutes' | 'hours' | 'days' | 'weeks';

export const PERT_TIME_UNITS: readonly {
  id: PertTimeUnit;
  label: string;
  short: string;
}[] = [
  { id: 'minutes', label: 'Minutes', short: 'min' },
  { id: 'hours', label: 'Hours', short: 'h' },
  { id: 'days', label: 'Days', short: 'days' },
  { id: 'weeks', label: 'Weeks', short: 'weeks' },
];

export const MODEL_NOTE =
  'Basic single-activity PERT: TE = (O + 4M + P) / 6, SD = (P − O) / 6, Z = (D − TE) / SD, probability ≈ Φ(Z). Multi-path networks need critical-path variance analysis.';

export const DISCLAIMER =
  'Educational planning aid—not a guaranteed completion date or project-management certification.';

export const GUIDANCE_NOTE =
  'Enter optimistic, most probable, and pessimistic durations (any units—normalized internally). Add a desired completion time for Z-score and on-time probability under a normal approximation.';

export interface PertInput {
  estimatesOpen: boolean;
  resultsOpen: boolean;
  optimistic: string;
  optimisticUnit: PertTimeUnit;
  pessimistic: string;
  pessimisticUnit: PertTimeUnit;
  mostProbable: string;
  mostProbableUnit: PertTimeUnit;
  desired: string;
  desiredUnit: PertTimeUnit;
}

export interface PertResult {
  optimisticHours: number;
  mostProbableHours: number;
  pessimisticHours: number;
  desiredHours: number | null;
  teHours: number;
  sdHours: number;
  displayUnit: PertTimeUnit;
  teDisplay: number;
  sdDisplay: number;
  teLabel: string;
  sdLabel: string;
  zScore: number | null;
  zScoreLabel: string;
  probability: number | null;
  probabilityLabel: string;
  zeroVariance: boolean;
  modelNote: string;
  disclaimer: string;
}

export type PertFieldErrors = {
  form?: string;
  optimistic?: string;
  pessimistic?: string;
  mostProbable?: string;
  desired?: string;
};

export function createEmptyInput(): PertInput {
  return {
    estimatesOpen: true,
    resultsOpen: true,
    optimistic: '5',
    optimisticUnit: 'days',
    pessimistic: '9',
    pessimisticUnit: 'days',
    mostProbable: '6',
    mostProbableUnit: 'days',
    desired: '7',
    desiredUnit: 'days',
  };
}

export function createBlankInput(): PertInput {
  return {
    estimatesOpen: true,
    resultsOpen: true,
    optimistic: '',
    optimisticUnit: 'hours',
    pessimistic: '',
    pessimisticUnit: 'hours',
    mostProbable: '',
    mostProbableUnit: 'hours',
    desired: '',
    desiredUnit: 'hours',
  };
}

export function unitShort(unit: PertTimeUnit): string {
  return PERT_TIME_UNITS.find((u) => u.id === unit)?.short ?? unit;
}
