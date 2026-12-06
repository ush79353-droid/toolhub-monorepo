/** Omni pea gravel ≈ 111.6 lb/ft³ → 1,788 kg/m³. */
export const PEA_GRAVEL_DENSITY_KG_M3 = 1788;

export interface PeaGravelInput {
  lengthM: string;
  widthM: string;
  depthCm: string;
  pricePerTonne: string;
  pricePerM3: string;
}

export interface PeaGravelResult {
  densityKgM3: number;
  areaM2: number;
  volumeM3: number;
  weightKg: number;
  weightT: number;
  totalCostPkr: number | null;
  costBasis: 'tonne' | 'm3' | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PeaGravelFieldErrors = Partial<
  Record<keyof PeaGravelInput | 'form', string>
>;

export function createDefaultInput(): PeaGravelInput {
  return {
    lengthM: '10',
    widthM: '0.8',
    depthCm: '7.5',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function createEmptyInput(): PeaGravelInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function inputsEqual(a: PeaGravelInput, b: PeaGravelInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
