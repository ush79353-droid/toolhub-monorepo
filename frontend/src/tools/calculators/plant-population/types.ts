export interface PlantPopulationInput {
  fieldLengthM: string;
  fieldWidthM: string;
  plantSpacingCm: string;
  rowSpacingCm: string;
  walkwayCm: string;
  plantsPerStand: string;
}

export interface PlantPopulationResult {
  fieldAreaM2: number;
  fieldAreaHa: number;
  plantPopulation: number;
  plantPopulationPerAcre: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PlantPopulationFieldErrors = Partial<
  Record<keyof PlantPopulationInput | 'form', string>
>;

export function createDefaultInput(): PlantPopulationInput {
  return {
    fieldLengthM: '',
    fieldWidthM: '',
    plantSpacingCm: '',
    rowSpacingCm: '',
    walkwayCm: '0',
    plantsPerStand: '1',
  };
}

export function createEmptyInput(): PlantPopulationInput {
  return {
    fieldLengthM: '',
    fieldWidthM: '',
    plantSpacingCm: '',
    rowSpacingCm: '',
    walkwayCm: '',
    plantsPerStand: '',
  };
}
