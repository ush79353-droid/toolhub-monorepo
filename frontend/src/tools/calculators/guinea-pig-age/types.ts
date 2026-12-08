export type GuineaPigAgeUnit = 'years' | 'months';

export interface GuineaPigAgeInput {
  pigAge: string;
  unit: GuineaPigAgeUnit;
}

export interface GuineaPigAgeResult {
  pigAgeYears: number;
  humanAgeYears: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GuineaPigAgeFieldErrors = Partial<
  Record<'form' | 'pigAge', string>
>;

export function createDefaultInput(): GuineaPigAgeInput {
  return { pigAge: '2', unit: 'years' };
}

export function createEmptyInput(): GuineaPigAgeInput {
  return { pigAge: '', unit: 'years' };
}
