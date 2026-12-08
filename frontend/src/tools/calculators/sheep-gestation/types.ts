export type SheepGestationEdited = 'matingDate' | 'lambingDate';

export interface SheepGestationInput {
  matingDate: string;
  lambingDate: string;
  lastEdited: SheepGestationEdited;
}

export interface SheepGestationResult {
  matingDateIso: string;
  lambingDateIso: string;
  rangeStartIso: string;
  rangeEndIso: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SheepGestationFieldErrors = Partial<
  Record<'matingDate' | 'lambingDate' | 'form', string>
>;

export function createDefaultInput(): SheepGestationInput {
  return { matingDate: '', lambingDate: '', lastEdited: 'matingDate' };
}

export function createEmptyInput(): SheepGestationInput {
  return createDefaultInput();
}
