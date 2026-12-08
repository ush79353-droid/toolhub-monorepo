export interface TramadolForDogsInput {
  weightKg: string;
}

export interface TramadolForDogsResult {
  weightKg: number;
  minimumDoseMg: number;
  maximumDoseMg: number;
  maximumDoseAllowedMg: number;
  minimumDoseTablets25mg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TramadolForDogsFieldErrors = Partial<
  Record<keyof TramadolForDogsInput | 'form', string>
>;

export function createDefaultInput(): TramadolForDogsInput {
  return { weightKg: '' };
}

export function createEmptyInput(): TramadolForDogsInput {
  return createDefaultInput();
}
