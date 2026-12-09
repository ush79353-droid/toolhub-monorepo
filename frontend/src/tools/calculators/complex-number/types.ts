/**
 * Complex Number Calculator — z₁ ∘ z₂ and unary ops on z₁.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4, 5, 6,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 3;

export type AngleUnit = 'degrees' | 'radians';

export type ComplexOperation =
  | 'add'
  | 'subtract'
  | 'multiply'
  | 'divide'
  | 'power'
  | 'modulus'
  | 'argument'
  | 'conjugate'
  | 'reciprocal'
  | 'sqrt'
  | 'exp'
  | 'ln';

export const BINARY_OPERATIONS: readonly ComplexOperation[] = [
  'add',
  'subtract',
  'multiply',
  'divide',
  'power',
] as const;

export const UNARY_OPERATIONS: readonly ComplexOperation[] = [
  'modulus',
  'argument',
  'conjugate',
  'reciprocal',
  'sqrt',
  'exp',
  'ln',
] as const;

export const OPERATION_LABELS: Record<ComplexOperation, string> = {
  add: 'Addition',
  subtract: 'Subtraction',
  multiply: 'Multiplication',
  divide: 'Division',
  power: 'Power (z₁^z₂)',
  modulus: 'Modulus |z₁|',
  argument: 'Argument arg(z₁)',
  conjugate: 'Conjugate',
  reciprocal: 'Reciprocal 1/z₁',
  sqrt: 'Square root √z₁',
  exp: 'Exponential e^z₁',
  ln: 'Natural log Ln(z₁)',
};

export const MODEL_NOTE =
  'Enter z₁ = a + bi and (when needed) z₂ = c + di. Choose an operation and precision. Binary ops use both numbers; unary ops use z₁ only. Arguments use the principal value.';

export const DISCLAIMER =
  'Educational complex-arithmetic helper. Powers and logs use the principal branch. Displayed decimals follow the precision setting.';

export interface ComplexNumberInput {
  a: string;
  b: string;
  c: string;
  d: string;
  operation: ComplexOperation;
  precision: DecimalPrecision;
  angleUnit: AngleUnit;
}

export interface ComplexNumberResult {
  operation: ComplexOperation;
  operationLabel: string;
  z1Formatted: string;
  z2Formatted: string | null;
  resultReal: number;
  resultImag: number;
  resultFormatted: string;
  isScalar: boolean;
  scalarValue: number | null;
  modulus: number;
  modulusFormatted: string;
  argumentRad: number;
  argumentDeg: number;
  argumentFormatted: string;
  polarFormatted: string;
  z1Modulus: number;
  z1ArgumentFormatted: string;
  z2Modulus: number | null;
  z2ArgumentFormatted: string | null;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type ComplexNumberFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
  d?: string;
};

export function isBinaryOperation(op: ComplexOperation): boolean {
  return (BINARY_OPERATIONS as readonly string[]).includes(op);
}

export function createDefaultInput(): ComplexNumberInput {
  return {
    a: '3',
    b: '4',
    c: '2',
    d: '5',
    operation: 'add',
    precision: DEFAULT_PRECISION,
    angleUnit: 'degrees',
  };
}

export function createBlankInput(): ComplexNumberInput {
  return {
    a: '',
    b: '',
    c: '',
    d: '',
    operation: 'add',
    precision: DEFAULT_PRECISION,
    angleUnit: 'degrees',
  };
}
