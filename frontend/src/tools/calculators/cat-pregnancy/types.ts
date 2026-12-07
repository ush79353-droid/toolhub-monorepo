export interface CatPregnancyInput {
  matingDate: string;
}

export interface CatPregnancyResult {
  dueDateIso: string;
  earliestIso: string;
  latestIso: string;
  dueDateLabel: string;
  rangeLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CatPregnancyFieldErrors = Partial<
  Record<'matingDate' | 'form', string>
>;

export function createDefaultInput(): CatPregnancyInput {
  return { matingDate: '' };
}

export function createEmptyInput(): CatPregnancyInput {
  return createDefaultInput();
}
