export type YardShape =
  | 'box'
  | 'cube'
  | 'cylinder'
  | 'cone'
  | 'pyramid'
  | 'hemisphere'
  | 'rectangular_tube'
  | 'hollow_cylinder';

export interface CubicYardInput {
  shape: YardShape;
  lengthFt: string;
  widthFt: string;
  heightFt: string;
  radiusFt: string;
  innerLengthFt: string;
  innerWidthFt: string;
  innerRadiusFt: string;
  pricePerYd3Pkr: string;
}

export interface CubicYardResult {
  volumeYd3: number;
  totalPricePkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CubicYardFieldErrors = Partial<
  Record<keyof CubicYardInput | 'form', string>
>;

export function createDefaultInput(): CubicYardInput {
  return {
    shape: 'box',
    lengthFt: '',
    widthFt: '',
    heightFt: '',
    radiusFt: '',
    innerLengthFt: '',
    innerWidthFt: '',
    innerRadiusFt: '',
    pricePerYd3Pkr: '',
  };
}

export function createEmptyInput(): CubicYardInput {
  return createDefaultInput();
}

export function inputsEqual(a: CubicYardInput, b: CubicYardInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
