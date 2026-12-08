export type SwineGestationEdited = 'breedingDate' | 'farrowingDate';

export interface SwineGestationInput {
  breedingDate: string;
  farrowingDate: string;
  lastEdited: SwineGestationEdited;
}

export interface SwineGestationResult {
  breedingDateIso: string;
  farrowingDateIso: string;
  earliestDueIso: string;
  latestDueIso: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SwineGestationFieldErrors = Partial<
  Record<'breedingDate' | 'farrowingDate' | 'form', string>
>;

export function createDefaultInput(): SwineGestationInput {
  return { breedingDate: '', farrowingDate: '', lastEdited: 'breedingDate' };
}

export function createEmptyInput(): SwineGestationInput {
  return createDefaultInput();
}
