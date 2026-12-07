export interface PipeVolumeInput {
  innerDiameterCm: string;
  lengthCm: string;
  densityKgM3: string;
}

export interface PipeVolumeResult {
  innerDiameterCm: number;
  lengthCm: number;
  volumeL: number;
  volumeM3: number;
  densityKgM3: number;
  massKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PipeVolumeFieldErrors = Partial<
  Record<keyof PipeVolumeInput | 'form', string>
>;

export const DEFAULT_WATER_DENSITY = '997';

export function createDefaultInput(): PipeVolumeInput {
  return {
    innerDiameterCm: '',
    lengthCm: '',
    densityKgM3: DEFAULT_WATER_DENSITY,
  };
}

export function createEmptyInput(): PipeVolumeInput {
  return {
    innerDiameterCm: '',
    lengthCm: '',
    densityKgM3: '',
  };
}

export function inputsEqual(a: PipeVolumeInput, b: PipeVolumeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
