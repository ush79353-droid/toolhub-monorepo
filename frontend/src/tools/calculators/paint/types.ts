export interface PaintInput {
  lengthM: string;
  widthM: string;
  floorAreaM2: string;
  ceilingHeightM: string;
  volumeM3: string;
  doorHeightCm: string;
  doorWidthCm: string;
  doorCount: string;
  windowHeightCm: string;
  windowWidthCm: string;
  windowCount: string;
  coats: string;
  efficiencyM2PerL: string;
  pricePerL: string;
}

export interface PaintResult {
  wallAreaM2: number;
  doorAreaM2: number;
  windowAreaM2: number;
  paintAreaM2: number;
  paintLiters: number;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PaintFieldErrors = Partial<Record<keyof PaintInput | 'form', string>>;

export function createDefaultInput(): PaintInput {
  return {
    lengthM: '',
    widthM: '',
    floorAreaM2: '',
    ceilingHeightM: '',
    volumeM3: '',
    doorHeightCm: '200',
    doorWidthCm: '90',
    doorCount: '1',
    windowHeightCm: '90',
    windowWidthCm: '60',
    windowCount: '1',
    coats: '1',
    efficiencyM2PerL: '16',
    pricePerL: '',
  };
}

export function createEmptyInput(): PaintInput {
  return {
    lengthM: '',
    widthM: '',
    floorAreaM2: '',
    ceilingHeightM: '',
    volumeM3: '',
    doorHeightCm: '',
    doorWidthCm: '',
    doorCount: '',
    windowHeightCm: '',
    windowWidthCm: '',
    windowCount: '',
    coats: '',
    efficiencyM2PerL: '',
    pricePerL: '',
  };
}

export function inputsEqual(a: PaintInput, b: PaintInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
