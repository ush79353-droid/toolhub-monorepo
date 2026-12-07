export interface AngleCutInput {
  thicknessCm: string;
  outerACm: string;
  innerACm: string;
  kneeAgCm: string;
  outerBCm: string;
  innerBCm: string;
  kneeBpCm: string;
}

export interface AngleCutResult {
  A: number;
  a: number;
  ag: number;
  B: number;
  b: number;
  bp: number;
  alphaDeg: number;
  betaDeg: number;
  C: number;
  c: number;
  CA: number;
  CB: number;
  calculatedKeys: string[];
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AngleCutFieldErrors = Partial<
  Record<keyof AngleCutInput | 'form', string>
>;

export function createDefaultInput(): AngleCutInput {
  return createEmptyInput();
}

export function createEmptyInput(): AngleCutInput {
  return {
    thicknessCm: '',
    outerACm: '',
    innerACm: '',
    kneeAgCm: '',
    outerBCm: '',
    innerBCm: '',
    kneeBpCm: '',
  };
}

export function inputsEqual(a: AngleCutInput, b: AngleCutInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
