export type RoadBasePriceBasis = 'ton' | 'volume';

export interface RoadBaseInput {
  lengthM: string;
  widthM: string;
  depthCm: string;
  densityKgM3: string;
  compressionPct: string;
  priceBasis: RoadBasePriceBasis;
  pricePerTon: string;
  pricePerM3: string;
}

export interface RoadBaseResult {
  areaM2: number;
  volumeM3: number;
  densityKgM3: number;
  estimatedTonnes: number;
  compressionPct: number;
  compressedTonnes: number;
  priceBasis: RoadBasePriceBasis;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RoadBaseFieldErrors = Partial<
  Record<keyof RoadBaseInput | 'form', string>
>;

export function createDefaultInput(): RoadBaseInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    densityKgM3: '1430',
    compressionPct: '',
    priceBasis: 'ton',
    pricePerTon: '',
    pricePerM3: '',
  };
}

export function createEmptyInput(): RoadBaseInput {
  return {
    ...createDefaultInput(),
    densityKgM3: '',
  };
}

export function inputsEqual(a: RoadBaseInput, b: RoadBaseInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
