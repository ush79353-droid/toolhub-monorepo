export type SurfaceShape = 'rectangular' | 'circular';

export interface CrushedStoneInput {
  shape: SurfaceShape;
  lengthM: string;
  widthM: string;
  diameterM: string;
  depthCm: string;
  wastePct: string;
}

export interface CrushedStoneResult {
  volumeM3: number;
  weightT: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CrushedStoneFieldErrors = Partial<
  Record<keyof CrushedStoneInput | 'form', string>
>;

export function createDefaultInput(): CrushedStoneInput {
  return {
    shape: 'rectangular',
    lengthM: '',
    widthM: '',
    diameterM: '',
    depthCm: '',
    wastePct: '10',
  };
}

export function createEmptyInput(): CrushedStoneInput {
  return {
    ...createDefaultInput(),
    wastePct: '',
  };
}

export function inputsEqual(
  a: CrushedStoneInput,
  b: CrushedStoneInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
