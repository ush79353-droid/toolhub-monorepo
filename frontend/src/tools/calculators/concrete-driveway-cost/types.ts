export interface ConcreteDrivewayCostInput {
  lengthM: string;
  widthM: string;
  depthCm: string;
  gravelDepthCm: string;
  edgeRebarSpacingCm: string;
  rebarSpacingCm: string;
  singleRebarLengthM: string;
  priceConcretePkrM3: string;
  priceGravelPkrM3: string;
  priceRebarPkrM: string;
  priceFormsPkrM: string;
}

export interface ConcreteDrivewayCostResult {
  concreteM3: number;
  gravelM3: number;
  rebarLengthM: number;
  rebarPieces: number;
  formsLengthM: number;
  costConcretePkr: number | null;
  costGravelPkr: number | null;
  costRebarPkr: number | null;
  costFormsPkr: number | null;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ConcreteDrivewayCostFieldErrors = Partial<
  Record<keyof ConcreteDrivewayCostInput | 'form', string>
>;

export function createDefaultInput(): ConcreteDrivewayCostInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    gravelDepthCm: '8',
    edgeRebarSpacingCm: '8',
    rebarSpacingCm: '30',
    singleRebarLengthM: '6',
    priceConcretePkrM3: '',
    priceGravelPkrM3: '',
    priceRebarPkrM: '',
    priceFormsPkrM: '',
  };
}

export function createEmptyInput(): ConcreteDrivewayCostInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    gravelDepthCm: '',
    edgeRebarSpacingCm: '',
    rebarSpacingCm: '',
    singleRebarLengthM: '',
    priceConcretePkrM3: '',
    priceGravelPkrM3: '',
    priceRebarPkrM: '',
    priceFormsPkrM: '',
  };
}

export function inputsEqual(
  a: ConcreteDrivewayCostInput,
  b: ConcreteDrivewayCostInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
