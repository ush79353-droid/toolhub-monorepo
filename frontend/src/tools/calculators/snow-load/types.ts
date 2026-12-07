export type SnowType =
  | 'fresh'
  | 'dampFresh'
  | 'settled'
  | 'windPacked'
  | 'veryWet'
  | 'ice';

export interface SnowLoadInput {
  lengthM: string;
  widthM: string;
  pitchX12: string;
  coverCm: string;
  snowType: SnowType;
  province: string;
  location: string;
  showAdvanced: boolean;
  exposureCw: string;
  slipperinessCs: string;
  importanceIs: string;
}

export interface SnowLoadResult {
  pitchDeg: number;
  roofAreaM2: number;
  densityKgM3: number;
  snowLoadKpa: number;
  totalSnowWeightKg: number;
  ssKpa: number;
  srKpa: number;
  maxLoadKpa: number;
  maxCoverCm: number;
  maxWeightKg: number;
  shouldShovel: boolean;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SnowLoadFieldErrors = Partial<
  Record<keyof SnowLoadInput | 'form', string>
>;

export function createDefaultInput(): SnowLoadInput {
  return {
    lengthM: '',
    widthM: '',
    pitchX12: '0',
    coverCm: '',
    snowType: 'veryWet',
    province: 'British Columbia',
    location: '100 Mile House',
    showAdvanced: false,
    exposureCw: '1',
    slipperinessCs: '1',
    importanceIs: '1',
  };
}

export function createEmptyInput(): SnowLoadInput {
  return {
    ...createDefaultInput(),
    pitchX12: '',
  };
}

export function inputsEqual(a: SnowLoadInput, b: SnowLoadInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
