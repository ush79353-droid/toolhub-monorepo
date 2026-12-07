export interface Ft2Yd3Input {
  areaFt2: string;
  depthIn: string;
  volumeYd3: string;
}

export interface Ft2Yd3Result {
  areaFt2: number;
  depthIn: number;
  volumeYd3: number;
  solvedField: 'areaFt2' | 'depthIn' | 'volumeYd3';
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type Ft2Yd3FieldErrors = Partial<
  Record<keyof Ft2Yd3Input | 'form', string>
>;

export function createDefaultInput(): Ft2Yd3Input {
  return { areaFt2: '', depthIn: '', volumeYd3: '' };
}

export function createEmptyInput(): Ft2Yd3Input {
  return createDefaultInput();
}

export function inputsEqual(a: Ft2Yd3Input, b: Ft2Yd3Input): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
