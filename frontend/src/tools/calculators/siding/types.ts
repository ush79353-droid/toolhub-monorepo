export type SidingSurface = 'wall' | 'gable';

export interface SidingInput {
  surface: SidingSurface;
  heightM: string;
  widthM: string;
  doorCount: string;
  doorHeightCm: string;
  doorWidthCm: string;
  windowCount: string;
  windowHeightCm: string;
  windowWidthCm: string;
  wastePercent: string;
  unitPricePerM2: string;
}

export interface SidingResult {
  grossAreaM2: number;
  doorAreaM2: number;
  windowAreaM2: number;
  netAreaM2: number;
  sidingNeededM2: number;
  totalPrice: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SidingFieldErrors = Partial<
  Record<keyof SidingInput | 'form', string>
>;

export function createDefaultInput(): SidingInput {
  return {
    surface: 'wall',
    heightM: '',
    widthM: '',
    doorCount: '0',
    doorHeightCm: '200',
    doorWidthCm: '90',
    windowCount: '0',
    windowHeightCm: '120',
    windowWidthCm: '90',
    wastePercent: '5',
    unitPricePerM2: '',
  };
}

export function createEmptyInput(): SidingInput {
  return {
    surface: 'wall',
    heightM: '',
    widthM: '',
    doorCount: '',
    doorHeightCm: '',
    doorWidthCm: '',
    windowCount: '',
    windowHeightCm: '',
    windowWidthCm: '',
    wastePercent: '',
    unitPricePerM2: '',
  };
}

export function inputsEqual(a: SidingInput, b: SidingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
