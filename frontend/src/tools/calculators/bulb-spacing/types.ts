export type PlantGrid = 'rectangular' | 'triangular';

export type BulbPlantId =
  | 'allium'
  | 'anemone'
  | 'bluebell'
  | 'crocus'
  | 'cyclamen'
  | 'daffodil'
  | 'fritillaria'
  | 'hyacinth'
  | 'iris'
  | 'muscari'
  | 'tulip'
  | 'snowdrop'
  | 'custom';

export interface BulbSpacingInput {
  grid: PlantGrid;
  lengthM: string;
  widthM: string;
  borderM: string;
  plantId: BulbPlantId;
  plantSpacingCm: string;
  rowSpacingCm: string;
}

export interface BulbSpacingResult {
  areaM2: number;
  usableLengthM: number;
  usableWidthM: number;
  plantSpacingM: number;
  rowSpacingM: number;
  plantsPerRow: number;
  rows: number;
  plantCount: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BulbSpacingFieldErrors = Partial<
  Record<keyof BulbSpacingInput | 'form', string>
>;

export function createDefaultInput(): BulbSpacingInput {
  return {
    grid: 'rectangular',
    lengthM: '',
    widthM: '',
    borderM: '0',
    plantId: 'allium',
    plantSpacingCm: '10.16',
    rowSpacingCm: '10.16',
  };
}

export function createEmptyInput(): BulbSpacingInput {
  return {
    ...createDefaultInput(),
    borderM: '',
    plantSpacingCm: '',
    rowSpacingCm: '',
  };
}
