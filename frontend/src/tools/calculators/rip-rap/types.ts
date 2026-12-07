export type RipRapMode = 'd50' | 'volume' | 'both';
export type IsbashConstantId = 'high' | 'low';

export const ISBASH_C: Record<IsbashConstantId, number> = {
  high: 0.86,
  low: 1.2,
};

export interface RipRapInput {
  mode: RipRapMode;
  velocityMs: string;
  isbash: IsbashConstantId;
  gravityMs2: string;
  specificGravity: string;
  d50Cm: string;
  areaM2: string;
  depthM: string;
  densityKgM3: string;
  wastePct: string;
}

export interface RipRapResult {
  d50M: number | null;
  d50Cm: number | null;
  velocityMs: number | null;
  volumeM3: number | null;
  weightKg: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RipRapFieldErrors = Partial<
  Record<keyof RipRapInput | 'form', string>
>;

export function createDefaultInput(): RipRapInput {
  return {
    mode: 'd50',
    velocityMs: '',
    isbash: 'high',
    gravityMs2: '9.806',
    specificGravity: '2.5',
    d50Cm: '',
    areaM2: '',
    depthM: '',
    densityKgM3: '1680',
    wastePct: '0',
  };
}

export function createEmptyInput(): RipRapInput {
  return {
    ...createDefaultInput(),
    gravityMs2: '',
    specificGravity: '',
    densityKgM3: '',
    wastePct: '',
  };
}

export function inputsEqual(a: RipRapInput, b: RipRapInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
