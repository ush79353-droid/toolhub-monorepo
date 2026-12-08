export interface TreeSpacingInput {
  lengthM: string;
  widthM: string;
  speciesId: string;
  spacingM: string;
}

export interface TreeSpacingResult {
  areaM2: number;
  areaAcres: number;
  spacingM: number;
  treePopulation: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TreeSpacingFieldErrors = Partial<
  Record<keyof TreeSpacingInput | 'form', string>
>;

export function createDefaultInput(): TreeSpacingInput {
  return {
    lengthM: '',
    widthM: '',
    speciesId: '',
    spacingM: '',
  };
}

export function createEmptyInput(): TreeSpacingInput {
  return createDefaultInput();
}
