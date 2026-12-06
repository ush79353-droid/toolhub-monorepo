export type ShedRoofType = 'flat' | 'slanted' | 'gable';

export interface DiyShedCostInput {
  roofType: ShedRoofType;
  widthM: string;
  lengthM: string;
  wallHeightM: string;
  roofRiseM: string;
  overhangM: string;
  priceFloor: string;
  priceWall: string;
  priceRoof: string;
}

export interface DiyShedCostResult {
  rafterSpanM: number;
  floorAreaM2: number;
  wallAreaM2: number;
  roofAreaM2: number;
  costFloor: number | null;
  costWall: number | null;
  costRoof: number | null;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DiyShedCostFieldErrors = Partial<
  Record<keyof DiyShedCostInput | 'form', string>
>;

export function createDefaultInput(): DiyShedCostInput {
  return {
    roofType: 'slanted',
    widthM: '',
    lengthM: '',
    wallHeightM: '',
    roofRiseM: '',
    overhangM: '',
    priceFloor: '',
    priceWall: '',
    priceRoof: '',
  };
}

export function createEmptyInput(): DiyShedCostInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: DiyShedCostInput,
  b: DiyShedCostInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
