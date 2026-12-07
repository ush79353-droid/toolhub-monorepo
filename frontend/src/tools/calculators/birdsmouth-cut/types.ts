export type PitchMode = 'angle' | 'percent' | 'x12';

export interface BirdsmouthCutInput {
  buildingWidthM: string;
  ridgeThicknessCm: string;
  pitchMode: PitchMode;
  pitchAngleDeg: string;
  pitchPercent: string;
  pitchX12: string;
  seatCutCm: string;
  overhangM: string;
}

export interface BirdsmouthCutResult {
  thetaDeg: number;
  pitchPercent: number;
  pitchX12: number;
  runXM: number;
  riseYM: number;
  segmentLengthM: number;
  rafterLengthM: number;
  heelCutCm: number;
  minRafterDepthCm: number;
  minRidgeDepthCm: number;
  heightAbovePlateCm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BirdsmouthCutFieldErrors = Partial<
  Record<keyof BirdsmouthCutInput | 'form', string>
>;

export function createDefaultInput(): BirdsmouthCutInput {
  return createEmptyInput();
}

export function createEmptyInput(): BirdsmouthCutInput {
  return {
    buildingWidthM: '',
    ridgeThicknessCm: '',
    pitchMode: 'angle',
    pitchAngleDeg: '',
    pitchPercent: '',
    pitchX12: '',
    seatCutCm: '',
    overhangM: '',
  };
}

export function inputsEqual(
  a: BirdsmouthCutInput,
  b: BirdsmouthCutInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
