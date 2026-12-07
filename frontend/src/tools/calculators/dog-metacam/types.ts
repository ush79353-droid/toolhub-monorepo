export type MetacamForm = 'solution' | 'tablets';
export type MetacamSolutionStrength = 0.5 | 1.5;

export interface DogMetacamInput {
  weightKg: string;
  form: MetacamForm;
  solutionStrength: MetacamSolutionStrength;
}

export interface DogMetacamSolutionResult {
  kind: 'solution';
  weightKg: number;
  firstDayMg: number;
  maintenanceMg: number;
  strengthMgPerMl: number;
  firstDayMl: number;
  maintenanceMl: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export interface DogMetacamTabletsResult {
  kind: 'tablets';
  weightKg: number;
  firstDayMg: number;
  maintenanceMg: number;
  maintainTablets1mg: number;
  maintainTablets25mg: number;
  firstDayTablets1mg: number;
  firstDayTablets25mg: number;
  use1mgBand: boolean;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogMetacamResult =
  | DogMetacamSolutionResult
  | DogMetacamTabletsResult;

export type DogMetacamFieldErrors = Partial<
  Record<keyof DogMetacamInput | 'form', string>
>;

export function createDefaultInput(): DogMetacamInput {
  return {
    weightKg: '',
    form: 'solution',
    solutionStrength: 0.5,
  };
}

export function createEmptyInput(): DogMetacamInput {
  return createDefaultInput();
}
