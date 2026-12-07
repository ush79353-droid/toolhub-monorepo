export type FireFlowMethod = 'nfa' | 'isu';

export interface FireFlowInput {
  method: FireFlowMethod;
  lengthM: string;
  widthM: string;
  heightM: string;
  involvementPct: string;
  burningFloors: string;
  interiorExposures: string;
  exteriorExposures: string;
}

export interface FireFlowResult {
  rffM3PerMin: number;
  rffGpm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FireFlowFieldErrors = Partial<
  Record<keyof FireFlowInput | 'form', string>
>;

export function createDefaultInput(): FireFlowInput {
  return {
    method: 'nfa',
    lengthM: '',
    widthM: '',
    heightM: '',
    involvementPct: '100',
    burningFloors: '1',
    interiorExposures: '0',
    exteriorExposures: '0',
  };
}

export function createEmptyInput(): FireFlowInput {
  return {
    ...createDefaultInput(),
    involvementPct: '',
    burningFloors: '',
    interiorExposures: '',
    exteriorExposures: '',
  };
}

export function inputsEqual(a: FireFlowInput, b: FireFlowInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
