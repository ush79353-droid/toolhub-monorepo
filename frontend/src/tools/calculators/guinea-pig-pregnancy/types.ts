export type GuineaPigPregnancyEditedField = 'breedingDate' | 'dueDate';

export interface GuineaPigPregnancyInput {
  breedingDate: string;
  dueDate: string;
  lastEdited: GuineaPigPregnancyEditedField;
}

export interface GuineaPigPregnancyResult {
  breedingDateIso: string;
  dueDateIso: string;
  earliestIso: string;
  latestIso: string;
  breedingDateLabel: string;
  dueDateLabel: string;
  earliestLabel: string;
  latestLabel: string;
  daysUntilDue: number;
  pregnancyDay: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GuineaPigPregnancyFieldErrors = Partial<
  Record<'breedingDate' | 'dueDate' | 'form', string>
>;

export function createDefaultInput(): GuineaPigPregnancyInput {
  return { breedingDate: '', dueDate: '', lastEdited: 'breedingDate' };
}

export function createEmptyInput(): GuineaPigPregnancyInput {
  return createDefaultInput();
}
