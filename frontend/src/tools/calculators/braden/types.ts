export const BRADEN_FIELDS = [
  'sensoryPerception',
  'moisture',
  'activity',
  'mobility',
  'nutrition',
  'frictionShear',
] as const;

export type BradenField = (typeof BRADEN_FIELDS)[number];

export type BradenFourPoint = 1 | 2 | 3 | 4;
export type BradenFrictionScore = 1 | 2 | 3;

export interface BradenInput {
  sensoryPerception: BradenFourPoint | null;
  moisture: BradenFourPoint | null;
  activity: BradenFourPoint | null;
  mobility: BradenFourPoint | null;
  nutrition: BradenFourPoint | null;
  frictionShear: BradenFrictionScore | null;
}

export type BradenBand = 'average' | 'mild' | 'moderate' | 'high';

export interface BradenSubscaleScore {
  key: BradenField;
  label: string;
  points: number;
}

export interface BradenResult {
  subscaleScores: BradenSubscaleScore[];
  total: number;
  band: BradenBand;
  bandLabel: string;
  interpretationSentence: string;
  disclaimer: string;
}

export type BradenFieldErrors = {
  form?: string;
};

export function createDefaultInput(): BradenInput {
  return {
    sensoryPerception: null,
    moisture: null,
    activity: null,
    mobility: null,
    nutrition: null,
    frictionShear: null,
  };
}

export function createEmptyInput(): BradenInput {
  return createDefaultInput();
}

export function inputsEqual(a: BradenInput, b: BradenInput): boolean {
  return BRADEN_FIELDS.every((key) => a[key] === b[key]);
}