export interface CellDilutionInput {
  initialConcentration: string;
  volumeForSuspension: string;
  finalConcentration: string;
  finalVolume: string;
}

export type CellDilutionSolvedField =
  | 'initialConcentration'
  | 'volumeForSuspension'
  | 'finalConcentration'
  | 'finalVolume';

export interface CellDilutionResult {
  solvedField: CellDilutionSolvedField;
  initialConcentration: number;
  volumeForSuspension: number;
  finalConcentration: number;
  finalVolume: number;
  diluentVolume: number;
  dilutionFactor: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CellDilutionFieldErrors = Partial<
  Record<keyof CellDilutionInput | 'form', string>
>;

export function createDefaultInput(): CellDilutionInput {
  return {
    initialConcentration: '',
    volumeForSuspension: '',
    finalConcentration: '',
    finalVolume: '',
  };
}

export function createEmptyInput(): CellDilutionInput {
  return createDefaultInput();
}
