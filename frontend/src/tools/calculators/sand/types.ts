/** Omni standard sand density. */
export const SAND_DENSITY_KG_M3 = 1601.948;

export interface SandInput {
  lengthM: string;
  widthM: string;
  depthCm: string;
  wastePct: string;
  pricePerTonne: string;
  pricePerM3: string;
}

export interface SandResult {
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

export type SandFieldErrors = Partial<
  Record<keyof SandInput | 'form', string>
>;

export function createDefaultInput(): SandInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    wastePct: '0',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function createEmptyInput(): SandInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    wastePct: '',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function inputsEqual(a: SandInput, b: SandInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
