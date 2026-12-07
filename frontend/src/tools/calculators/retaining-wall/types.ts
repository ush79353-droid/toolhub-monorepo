export type CapRowChoice = 'yes' | 'no';

export interface RetainingWallInput {
  capRow: CapRowChoice;
  wallHeightM: string;
  wallLengthM: string;
  blockHeightCm: string;
  blockLengthCm: string;
  backfillThicknessCm: string;
  backfillLengthM: string;
  backfillHeightM: string;
  wallBlockPricePkr: string;
  capBlockPricePkr: string;
  gravelPricePerKgPkr: string;
}

export interface RetainingWallResult {
  rows: number;
  columns: number;
  wallBlocks: number;
  capBlocks: number;
  backfillVolumeM3: number;
  backfillWeightKg: number;
  wallBlocksCostPkr: number;
  capBlocksCostPkr: number;
  gravelCostPkr: number;
  totalCostPkr: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RetainingWallFieldErrors = Partial<
  Record<keyof RetainingWallInput | 'form', string>
>;

export function createDefaultInput(): RetainingWallInput {
  return {
    capRow: 'yes',
    wallHeightM: '',
    wallLengthM: '',
    blockHeightCm: '',
    blockLengthCm: '',
    backfillThicknessCm: '30',
    backfillLengthM: '',
    backfillHeightM: '',
    wallBlockPricePkr: '',
    capBlockPricePkr: '',
    gravelPricePerKgPkr: '',
  };
}

export function createEmptyInput(): RetainingWallInput {
  return {
    ...createDefaultInput(),
    backfillThicknessCm: '',
  };
}

export function inputsEqual(
  a: RetainingWallInput,
  b: RetainingWallInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
