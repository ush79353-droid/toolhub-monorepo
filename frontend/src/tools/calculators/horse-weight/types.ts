export type HorseType = 'arabian' | 'pony' | 'stock';

export interface HorseWeightInput {
  horseType: HorseType;
  heightCm: string;
  neckCm: string;
  girthCm: string;
  lengthCm: string;
}

export interface HorseWeightResult {
  horseType: HorseType;
  actualWeightKg: number;
  idealWeightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HorseWeightFieldErrors = Partial<
  Record<
    'form' | 'heightCm' | 'neckCm' | 'girthCm' | 'lengthCm',
    string
  >
>;

export function createDefaultInput(): HorseWeightInput {
  return {
    horseType: 'arabian',
    heightCm: '150',
    neckCm: '90',
    girthCm: '180',
    lengthCm: '160',
  };
}

export function createEmptyInput(): HorseWeightInput {
  return {
    horseType: 'arabian',
    heightCm: '',
    neckCm: '',
    girthCm: '',
    lengthCm: '',
  };
}
