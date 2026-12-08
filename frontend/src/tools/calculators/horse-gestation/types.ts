export type HorseGestationEditedField = 'matingDate' | 'foalingDate';

export interface HorseGestationInput {
  matingDate: string;
  foalingDate: string;
  lastEdited: HorseGestationEditedField;
}

export interface HorseGestationResult {
  matingDateIso: string;
  foalingDateIso: string;
  earliestIso: string;
  latestIso: string;
  matingDateLabel: string;
  foalingDateLabel: string;
  earliestLabel: string;
  latestLabel: string;
  daysUntilFoaling: number;
  pregnancyDay: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HorseGestationFieldErrors = Partial<
  Record<'matingDate' | 'foalingDate' | 'form', string>
>;

export function createDefaultInput(): HorseGestationInput {
  return { matingDate: '', foalingDate: '', lastEdited: 'matingDate' };
}

export function createEmptyInput(): HorseGestationInput {
  return createDefaultInput();
}
