export interface PaverSandInput {
  widthCm: string;
  lengthCm: string;
  areaM2: string;
  depthCm: string;
  densityKgPerM3: string;
  pricePerTonne: string;
  pricePerM3: string;
}

export interface PaverSandResult {
  areaM2: number;
  volumeM3: number;
  weightTonnes: number;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PaverSandFieldErrors = Partial<
  Record<keyof PaverSandInput | 'form', string>
>;

export function createDefaultInput(): PaverSandInput {
  return {
    widthCm: '',
    lengthCm: '',
    areaM2: '',
    depthCm: '',
    densityKgPerM3: '1602',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function createEmptyInput(): PaverSandInput {
  return {
    widthCm: '',
    lengthCm: '',
    areaM2: '',
    depthCm: '',
    densityKgPerM3: '',
    pricePerTonne: '',
    pricePerM3: '',
  };
}

export function inputsEqual(a: PaverSandInput, b: PaverSandInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
