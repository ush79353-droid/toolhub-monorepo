export const PHQ2_FIELDS = ['littleInterest', 'feelingDown'] as const;

export type Phq2Field = (typeof PHQ2_FIELDS)[number];

/** PHQ item frequency: 0–3 for each of the two PHQ-9 stem items. */
export type Phq2ItemScore = 0 | 1 | 2 | 3;

export interface Phq2Input {
  littleInterest: Phq2ItemScore | null;
  feelingDown: Phq2ItemScore | null;
}

export interface Phq2ReferenceStats {
  mddPositivePredictiveValuePercent: number;
  mddLikelihoodRatio: number;
  anyDisorderPositivePredictiveValuePercent: number;
  anyDisorderLikelihoodRatio: number;
}

export interface Phq2Result {
  total: number;
  formattedTotal: string;
  screenPositive: boolean;
  screenLabel: string;
  screenNote: string;
  referenceStats: Phq2ReferenceStats | null;
  referencePopulationNote: string;
  disclaimer: string;
}

export type Phq2FieldErrors = {
  form?: string;
};

export function createDefaultInput(): Phq2Input {
  return {
    littleInterest: null,
    feelingDown: null,
  };
}

export function createEmptyInput(): Phq2Input {
  return createDefaultInput();
}

export function inputsEqual(a: Phq2Input, b: Phq2Input): boolean {
  return PHQ2_FIELDS.every((key) => a[key] === b[key]);
}