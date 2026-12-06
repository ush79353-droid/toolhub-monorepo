export type LandscapeRockShape = 'rectangular' | 'circular';

export interface LandscapeRockInput {
  shape: LandscapeRockShape;
  lengthM: string;
  widthM: string;
  diameterM: string;
  depthCm: string;
  wastePercent: string;
  showWaste: boolean;
}

export interface LandscapeRockResult {
  areaM2: number;
  depthM: number;
  baseVolumeM3: number;
  wastePercent: number;
  orderVolumeM3: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LandscapeRockFieldErrors = Partial<
  Record<keyof LandscapeRockInput | 'form', string>
>;

export function createDefaultInput(): LandscapeRockInput {
  return {
    shape: 'rectangular',
    lengthM: '4',
    widthM: '5',
    diameterM: '4',
    depthCm: '5',
    wastePercent: '10',
    showWaste: false,
  };
}

export function createEmptyInput(): LandscapeRockInput {
  return {
    shape: 'rectangular',
    lengthM: '',
    widthM: '',
    diameterM: '',
    depthCm: '',
    wastePercent: '10',
    showWaste: false,
  };
}

export function inputsEqual(
  a: LandscapeRockInput,
  b: LandscapeRockInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
