export interface KFactorInput {
  thicknessMm: string;
  insideRadiusMm: string;
  bendAngleDeg: string;
  bendAllowanceMm: string;
  kFactor: string;
  neutralAxisMm: string;
}

export interface KFactorResult {
  thicknessMm: number;
  insideRadiusMm: number;
  bendAngleDeg: number;
  bendAllowanceMm: number;
  kFactor: number;
  neutralAxisMm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type KFactorFieldErrors = Partial<
  Record<keyof KFactorInput | 'form', string>
>;

export function createDefaultInput(): KFactorInput {
  return {
    thicknessMm: '',
    insideRadiusMm: '',
    bendAngleDeg: '',
    bendAllowanceMm: '',
    kFactor: '',
    neutralAxisMm: '',
  };
}

export function createEmptyInput(): KFactorInput {
  return createDefaultInput();
}

export function inputsEqual(a: KFactorInput, b: KFactorInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
