export interface VerticalCurveInput {
  elevationBvcM: string;
  g1Percent: string;
  g2Percent: string;
  lengthM: string;
  showPoint: boolean;
  xM: string;
}

export type VerticalCurveFieldErrors = Partial<
  Record<
    'elevationBvcM' | 'g1Percent' | 'g2Percent' | 'lengthM' | 'xM' | 'form',
    string
  >
>;

export function createDefaultInput(): VerticalCurveInput {
  return {
    elevationBvcM: '',
    g1Percent: '',
    g2Percent: '',
    lengthM: '',
    showPoint: false,
    xM: '',
  };
}

export function createEmptyInput(): VerticalCurveInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: VerticalCurveInput,
  b: VerticalCurveInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
