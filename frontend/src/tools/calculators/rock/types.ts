/** Omni Rock Calculator — Rock Gravel density. */
export const ROCK_GRAVEL_DENSITY_KG_M3 = 1800;

export interface RockInput {
  lengthM: string;
  widthM: string;
  depthCm: string;
  includeWaste: boolean;
  wastePct: string;
  pricePerTonne: string;
}

export interface RockResult {
  densityKgM3: number;
  areaM2: number;
  volumeM3: number;
  weightKg: number;
  weightT: number;
  finalWeightKg: number;
  finalWeightT: number;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RockFieldErrors = Partial<Record<keyof RockInput | 'form', string>>;

export function createDefaultInput(): RockInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    includeWaste: false,
    wastePct: '10',
    pricePerTonne: '',
  };
}

export function createEmptyInput(): RockInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    includeWaste: false,
    wastePct: '',
    pricePerTonne: '',
  };
}

export function inputsEqual(a: RockInput, b: RockInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
