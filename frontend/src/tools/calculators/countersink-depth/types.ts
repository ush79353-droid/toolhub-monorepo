export interface CountersinkDepthInput {
  diameterCm: string;
  angleDeg: string;
  depthCm: string;
}

export interface CountersinkDepthResult {
  diameterCm: number;
  angleDeg: number;
  depthCm: number;
  solvedField: 'diameterCm' | 'angleDeg' | 'depthCm';
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CountersinkDepthFieldErrors = Partial<
  Record<keyof CountersinkDepthInput | 'form', string>
>;

export function createDefaultInput(): CountersinkDepthInput {
  return {
    diameterCm: '',
    angleDeg: '',
    depthCm: '',
  };
}

export function createEmptyInput(): CountersinkDepthInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: CountersinkDepthInput,
  b: CountersinkDepthInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
