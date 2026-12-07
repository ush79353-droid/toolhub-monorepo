export const DEFAULT_ASPHALT_DENSITY_KG_M3 = 2400;

export interface AsphaltInput {
  lengthM: string;
  widthM: string;
  areaM2: string;
  thicknessCm: string;
  densityKgM3: string;
  costPerTonnePkr: string;
}

export interface AsphaltResult {
  lengthM: number | null;
  widthM: number | null;
  areaM2: number;
  thicknessCm: number;
  volumeM3: number;
  densityKgM3: number;
  weightT: number;
  costPerTonnePkr: number | null;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AsphaltFieldErrors = Partial<
  Record<keyof AsphaltInput | 'form', string>
>;

export function createDefaultInput(): AsphaltInput {
  return {
    lengthM: '',
    widthM: '',
    areaM2: '',
    thicknessCm: '',
    densityKgM3: String(DEFAULT_ASPHALT_DENSITY_KG_M3),
    costPerTonnePkr: '',
  };
}

export function createEmptyInput(): AsphaltInput {
  return {
    lengthM: '',
    widthM: '',
    areaM2: '',
    thicknessCm: '',
    densityKgM3: '',
    costPerTonnePkr: '',
  };
}

export function inputsEqual(a: AsphaltInput, b: AsphaltInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
