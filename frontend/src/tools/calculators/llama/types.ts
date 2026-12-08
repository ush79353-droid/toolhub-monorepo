export type LlamaEditedField = 'matingDate' | 'dueDate';

export interface LlamaInput {
  matingDate: string;
  dueDate: string;
  lastEdited: LlamaEditedField;
}

export interface LlamaResult {
  matingDateIso: string;
  dueDateIso: string;
  earliestIso: string;
  latestIso: string;
  matingDateLabel: string;
  dueDateLabel: string;
  earliestLabel: string;
  latestLabel: string;
  daysUntilDue: number;
  pregnancyDay: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LlamaFieldErrors = Partial<
  Record<'matingDate' | 'dueDate' | 'form', string>
>;

export function createDefaultInput(): LlamaInput {
  return { matingDate: '', dueDate: '', lastEdited: 'matingDate' };
}

export function createEmptyInput(): LlamaInput {
  return createDefaultInput();
}
