export interface AngleOfDepressionInput {
  verticalM: string;
  horizontalM: string;
  angleDeg: string;
}

export interface AngleOfDepressionResult {
  verticalM: number;
  horizontalM: number;
  angleDeg: number;
  solvedField: 'verticalM' | 'horizontalM' | 'angleDeg';
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AngleOfDepressionFieldErrors = Partial<
  Record<keyof AngleOfDepressionInput | 'form', string>
>;

export function createDefaultInput(): AngleOfDepressionInput {
  return createEmptyInput();
}

export function createEmptyInput(): AngleOfDepressionInput {
  return { verticalM: '', horizontalM: '', angleDeg: '' };
}

export function inputsEqual(
  a: AngleOfDepressionInput,
  b: AngleOfDepressionInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
