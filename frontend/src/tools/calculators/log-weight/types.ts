export type LogWoodShape = 'log' | 'board';
export type LogQuantityMode = 'count' | 'stack';

/** Omni green densities (lb/ft³) × 16.018463 → kg/m³. */
export const WOOD_SPECIES = [
  { id: 'alder-red', label: 'Alder, red', densityKgM3: 736.8 },
  { id: 'oak-red', label: 'Oak, red', densityKgM3: 1009.2 },
  { id: 'oak-white', label: 'Oak, white', densityKgM3: 993.1 },
  { id: 'pine-white', label: 'Pine, white', densityKgM3: 576.7 },
  { id: 'cedar-western-red', label: 'Cedar, western red', densityKgM3: 448.5 },
  { id: 'walnut-black', label: 'Walnut, black', densityKgM3: 929.1 },
  { id: 'douglas-fir', label: 'Fir, Douglas', densityKgM3: 624.7 },
  { id: 'custom', label: 'Custom density', densityKgM3: null },
] as const;

export type WoodSpeciesId = (typeof WOOD_SPECIES)[number]['id'];

export interface LogWeightInput {
  speciesId: WoodSpeciesId;
  densityKgM3: string;
  shape: LogWoodShape;
  diameterSmallCm: string;
  diameterLargeCm: string;
  diameterMidCm: string;
  lengthM: string;
  boardThicknessCm: string;
  boardWidthCm: string;
  quantityMode: LogQuantityMode;
  quantity: string;
  stackWidthM: string;
  stackHeightM: string;
}

export interface LogWeightResult {
  densityKgM3: number;
  volumePerPieceM3: number;
  weightPerPieceKg: number;
  pieceCount: number;
  totalVolumeM3: number;
  totalWeightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LogWeightFieldErrors = Partial<
  Record<keyof LogWeightInput | 'form', string>
>;

export function createDefaultInput(): LogWeightInput {
  return {
    speciesId: 'alder-red',
    densityKgM3: '736.8',
    shape: 'log',
    diameterSmallCm: '30',
    diameterLargeCm: '30',
    diameterMidCm: '',
    lengthM: '3',
    boardThicknessCm: '5',
    boardWidthCm: '20',
    quantityMode: 'count',
    quantity: '1',
    stackWidthM: '',
    stackHeightM: '',
  };
}

export function createEmptyInput(): LogWeightInput {
  return {
    ...createDefaultInput(),
    diameterSmallCm: '',
    diameterLargeCm: '',
    diameterMidCm: '',
    lengthM: '',
    boardThicknessCm: '',
    boardWidthCm: '',
    quantity: '',
    stackWidthM: '',
    stackHeightM: '',
  };
}

export function inputsEqual(a: LogWeightInput, b: LogWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
