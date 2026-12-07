export interface MiterAngleInput {
  jointAngleDeg: string;
  widthACm: string;
  widthBCm: string;
}

export interface MiterAngleResult {
  jointAngleDeg: number;
  widthACm: number;
  widthBCm: number;
  alphaDeg: number;
  betaDeg: number;
  sawAlphaDeg: number;
  sawBetaDeg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type MiterAngleFieldErrors = Partial<
  Record<keyof MiterAngleInput | 'form', string>
>;

export function createDefaultInput(): MiterAngleInput {
  return {
    jointAngleDeg: '',
    widthACm: '',
    widthBCm: '',
  };
}

export function createEmptyInput(): MiterAngleInput {
  return createDefaultInput();
}

export function inputsEqual(a: MiterAngleInput, b: MiterAngleInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
