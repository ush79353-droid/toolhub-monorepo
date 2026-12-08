export type PlantingType = 'garden' | 'hedgerow';
export type GardenGrid = 'square' | 'rectangular' | 'triangular';
export type HedgerowQuestion = 'howMany' | 'arrange';
export type HedgerowRows = '1' | '2' | '3' | '4' | '5';

export interface PlantSpacingInput {
  plantingType: PlantingType;
  gardenGrid: GardenGrid;
  lengthM: string;
  widthM: string;
  borderCm: string;
  plantSpacingCm: string;
  rowSpacingCm: string;
  densityPerM2: string;
  hedgeQuestion: HedgerowQuestion;
  hedgeRows: HedgerowRows;
  hedgeLengthM: string;
  hedgeSpacingCm: string;
  hedgePlantsPerRow: string;
  costPerPlant: string;
}

export interface PlantSpacingResult {
  areaM2: number;
  densityPerM2: number | null;
  rows: number | null;
  plantsPerRow: number | null;
  evenRowPlants: number | null;
  totalPlants: number;
  triangleRowSpacingM: number | null;
  plantingCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PlantSpacingFieldErrors = Partial<
  Record<keyof PlantSpacingInput | 'form', string>
>;

export function createDefaultInput(): PlantSpacingInput {
  return {
    plantingType: 'garden',
    gardenGrid: 'square',
    lengthM: '3',
    widthM: '2',
    borderCm: '0',
    plantSpacingCm: '50',
    rowSpacingCm: '50',
    densityPerM2: '',
    hedgeQuestion: 'howMany',
    hedgeRows: '1',
    hedgeLengthM: '',
    hedgeSpacingCm: '33',
    hedgePlantsPerRow: '',
    costPerPlant: '',
  };
}

export function createEmptyInput(): PlantSpacingInput {
  return {
    plantingType: 'garden',
    gardenGrid: 'square',
    lengthM: '',
    widthM: '',
    borderCm: '0',
    plantSpacingCm: '',
    rowSpacingCm: '',
    densityPerM2: '',
    hedgeQuestion: 'howMany',
    hedgeRows: '1',
    hedgeLengthM: '',
    hedgeSpacingCm: '',
    hedgePlantsPerRow: '',
    costPerPlant: '',
  };
}
