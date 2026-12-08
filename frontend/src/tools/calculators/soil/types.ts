export type SoilPriceMode = 'volume' | 'mass';

export interface SoilInput {
  lengthM: string;
  widthM: string;
  depthCm: string;
  densityKgPerM3: string;
  priceMode: SoilPriceMode;
  pricePerTonnePkr: string;
  pricePerM3Pkr: string;
}

export interface SoilResult {
  areaM2: number;
  volumeM3: number;
  weightTonnes: number;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SoilFieldErrors = Partial<Record<keyof SoilInput | 'form', string>>;

export function createDefaultInput(): SoilInput {
  return {
    lengthM: '10',
    widthM: '5',
    depthCm: '20',
    densityKgPerM3: '1200',
    priceMode: 'volume',
    pricePerTonnePkr: '',
    pricePerM3Pkr: '',
  };
}

export function createEmptyInput(): SoilInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    densityKgPerM3: '',
    priceMode: 'volume',
    pricePerTonnePkr: '',
    pricePerM3Pkr: '',
  };
}
