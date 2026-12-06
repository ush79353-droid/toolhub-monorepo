export type LimestoneType = 'crushed' | 'solid' | 'custom';

export const LIMESTONE_DENSITY_KG_M3: Record<
  Exclude<LimestoneType, 'custom'>,
  number
> = {
  crushed: 2410,
  solid: 2711,
};

export interface LimestoneInput {
  limestoneType: LimestoneType;
  densityKgM3: string;
  lengthM: string;
  widthM: string;
  depthCm: string;
  wastePercent: string;
  pricePerTonne: string;
  pricePerM3: string;
}

export interface LimestoneResult {
  densityKgM3: number;
  areaM2: number;
  baseVolumeM3: number;
  wastePercent: number;
  volumeNeededM3: number;
  weightKg: number;
  weightT: number;
  totalCostPkr: number | null;
  costBasis: 'tonne' | 'm3' | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LimestoneFieldErrors = Partial<
  Record<keyof LimestoneInput | 'form', string>
>;

export function createDefaultInput(): LimestoneInput {
  return {
    limestoneType: 'crushed',
    densityKgM3: String(LIMESTONE_DENSITY_KG_M3.crushed),
    lengthM: '10',
    widthM: '3',
    depthCm: '10',
    wastePercent: '5',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function createEmptyInput(): LimestoneInput {
  return {
    limestoneType: 'crushed',
    densityKgM3: String(LIMESTONE_DENSITY_KG_M3.crushed),
    lengthM: '',
    widthM: '',
    depthCm: '',
    wastePercent: '5',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function inputsEqual(a: LimestoneInput, b: LimestoneInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
