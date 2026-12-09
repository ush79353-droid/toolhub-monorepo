/**
 * Complex Root Calculator — nth roots of z in Cartesian or polar form.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4, 5, 6,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 4;

export const MAX_ROOT_DEGREE = 64;

export type AngleUnit = 'degrees' | 'radians';

export type InputForm = 'cartesian' | 'polar';

export type OutputForm = 'cartesian' | 'polar' | 'both';

export const MODEL_NOTE =
  'Enter z in Cartesian (a + bi) or polar (r∠θ) form, choose n, and get all distinct nth roots equally spaced on a circle of radius ⁿ√r.';

export const DISCLAIMER =
  'Educational complex-root helper. Roots use the principal argument and De Moivre’s formula. Displayed decimals follow the precision setting.';

export interface ComplexRootInput {
  inputForm: InputForm;
  a: string;
  b: string;
  r: string;
  theta: string;
  angleUnit: AngleUnit;
  n: string;
  outputForm: OutputForm;
  setPrecision: boolean;
  precision: DecimalPrecision;
}

export interface ComplexRootEntry {
  k: number;
  re: number;
  im: number;
  magnitude: number;
  argRad: number;
  argDeg: number;
  cartesianFormatted: string;
  polarFormatted: string;
}

export interface ComplexRootResult {
  n: number;
  zRe: number;
  zIm: number;
  zMagnitude: number;
  zArgRad: number | null;
  zFormatted: string;
  zPolarFormatted: string;
  rootMagnitude: number;
  isZero: boolean;
  multiplicity: number;
  roots: readonly ComplexRootEntry[];
  outputForm: OutputForm;
  precision: DecimalPrecision;
  angleUnit: AngleUnit;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type ComplexRootFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  r?: string;
  theta?: string;
  n?: string;
};

export function createDefaultInput(): ComplexRootInput {
  return {
    inputForm: 'cartesian',
    a: '16',
    b: '0',
    r: '16',
    theta: '0',
    angleUnit: 'degrees',
    n: '4',
    outputForm: 'both',
    setPrecision: true,
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankInput(): ComplexRootInput {
  return {
    inputForm: 'cartesian',
    a: '',
    b: '',
    r: '',
    theta: '',
    angleUnit: 'degrees',
    n: '2',
    outputForm: 'both',
    setPrecision: true,
    precision: DEFAULT_PRECISION,
  };
}
