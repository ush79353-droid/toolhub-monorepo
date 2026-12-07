export type DogPregnancyEditedField = 'matingDate' | 'dueDate';

export interface DogPregnancyInput {
  matingDate: string;
  dueDate: string;
  lastEdited: DogPregnancyEditedField;
}

export interface DogPregnancyResult {
  matingDateIso: string;
  dueDateIso: string;
  matingDateLabel: string;
  dueDateLabel: string;
  daysUntilDue: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogPregnancyFieldErrors = Partial<
  Record<'matingDate' | 'dueDate' | 'form', string>
>;

export function createDefaultInput(): DogPregnancyInput {
  return { matingDate: '', dueDate: '', lastEdited: 'matingDate' };
}

export function createEmptyInput(): DogPregnancyInput {
  return createDefaultInput();
}
