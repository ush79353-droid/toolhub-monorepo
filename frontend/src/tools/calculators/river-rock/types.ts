/** Omni standard river rock density. */
export const RIVER_ROCK_DENSITY_KG_M3 = 1425;

export interface RiverRockInput {
  lengthM: string;
  widthM: string;
  depthCm: string;
  wastePct: string;
  pricePerTonne: string;
  pricePerM3: string;
}

export interface RiverRockResult {
  densityKgM3: number;
  areaM2: number;
  rawVolumeM3: number;
  volumeM3: number;
  weightKg: number;
  weightT: number;
  totalCostPkr: number | null;
  costBasis: 'tonne' | 'm3' | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RiverRockFieldErrors = Partial<
  Record<keyof RiverRockInput | 'form', string>
>;

export function createDefaultInput(): RiverRockInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    wastePct: '5',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function createEmptyInput(): RiverRockInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    wastePct: '',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function inputsEqual(a: RiverRockInput, b: RiverRockInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
