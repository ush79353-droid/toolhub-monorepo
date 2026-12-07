export interface SizeToWeightInput {
  lengthCm: string;
  widthCm: string;
  heightCm: string;
  densityKgM3: string;
}

export interface SizeToWeightResult {
  volumeCm3: number;
  volumeM3: number;
  densityKgM3: number;
  weightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SizeToWeightFieldErrors = Partial<
  Record<keyof SizeToWeightInput | 'form', string>
>;

export function createDefaultInput(): SizeToWeightInput {
  return {
    lengthCm: '',
    widthCm: '',
    heightCm: '',
    densityKgM3: '',
  };
}

export function createEmptyInput(): SizeToWeightInput {
  return createDefaultInput();
}

export function inputsEqual(a: SizeToWeightInput, b: SizeToWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
