export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in' | 'yd';

export const LENGTH_UNITS: readonly {
  value: LengthUnit;
  label: string;
  toMeters: number;
}[] = [
  { value: 'm', label: 'm', toMeters: 1 },
  { value: 'cm', label: 'cm', toMeters: 0.01 },
  { value: 'mm', label: 'mm', toMeters: 0.001 },
  { value: 'yd', label: 'yd', toMeters: 0.9144 },
  { value: 'ft', label: 'ft', toMeters: 0.3048 },
  { value: 'in', label: 'in', toMeters: 0.0254 },
];

export interface SquareYardsInput {
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  pricePerYd2: string;
}

export interface SquareYardsResult {
  areaM2: number;
  yardageYd2: number;
  estimatedPricePkr: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SquareYardsFieldErrors = Partial<
  Record<'length' | 'width' | 'pricePerYd2' | 'form', string>
>;

export function createDefaultInput(): SquareYardsInput {
  return {
    length: '',
    lengthUnit: 'm',
    width: '',
    widthUnit: 'm',
    pricePerYd2: '0',
  };
}

export function createEmptyInput(): SquareYardsInput {
  return {
    length: '',
    lengthUnit: 'm',
    width: '',
    widthUnit: 'm',
    pricePerYd2: '',
  };
}

export function inputsEqual(a: SquareYardsInput, b: SquareYardsInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
