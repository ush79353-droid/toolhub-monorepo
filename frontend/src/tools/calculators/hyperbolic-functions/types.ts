/**
 * Hyperbolic Functions Calculator — sinh…csch and inverses.
 */

export type HyperbolicMode = 'hyperbolic' | 'inverse';

export type HyperbolicFnKey =
  | 'sinh'
  | 'cosh'
  | 'tanh'
  | 'coth'
  | 'sech'
  | 'csch';

export type InverseFnKey =
  | 'asinh'
  | 'acosh'
  | 'atanh'
  | 'acoth'
  | 'asech'
  | 'acsch';

export type GraphFnKey = HyperbolicFnKey;

export const MODE_LABELS: Record<HyperbolicMode, string> = {
  hyperbolic: 'Hyperbolic functions',
  inverse: 'Inverse hyperbolic functions',
};

export const HYPERBOLIC_LABELS: Record<HyperbolicFnKey, string> = {
  sinh: 'sinh(x)',
  cosh: 'cosh(x)',
  tanh: 'tanh(x)',
  coth: 'coth(x)',
  sech: 'sech(x)',
  csch: 'csch(x)',
};

export const INVERSE_LABELS: Record<InverseFnKey, string> = {
  asinh: 'asinh(x) / arsinh(x)',
  acosh: 'acosh(x) / arcosh(x)',
  atanh: 'atanh(x) / artanh(x)',
  acoth: 'acoth(x) / arcoth(x)',
  asech: 'asech(x) / arsech(x)',
  acsch: 'acsch(x) / arcsch(x)',
};

export const MODEL_NOTE =
  'Enter x, pick hyperbolic or inverse mode, and set decimal precision. Domain limits apply per inverse function; undefined results are marked explicitly.';

export const DISCLAIMER =
  'Educational hyperbolic-function helper. Real-valued domains only; complex results are not returned. Extremely large |x| may saturate toward asymptotic limits.';

export interface HyperbolicFunctionsInput {
  mode: HyperbolicMode;
  value: string;
  /** Decimal places 0–12 */
  precision: number;
  /** Which primary curve to plot */
  graphFn: GraphFnKey;
}

export interface FnResultRow {
  key: string;
  label: string;
  formula: string;
  value: number | null;
  formatted: string;
  defined: boolean;
  note?: string;
}

export interface GraphPoint {
  x: number;
  y: number;
}

export interface HyperbolicFunctionsResult {
  mode: HyperbolicMode;
  input: number;
  precision: number;
  formattedInput: string;
  rows: readonly FnResultRow[];
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  graphFn: GraphFnKey;
  graphPoints: readonly GraphPoint[];
  highlight: GraphPoint | null;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export type HypFieldErrors = {
  form?: string;
  value?: string;
  precision?: string;
};

export function createDefaultInput(): HyperbolicFunctionsInput {
  return {
    mode: 'hyperbolic',
    value: '1',
    precision: 6,
    graphFn: 'sinh',
  };
}

export function createBlankInput(): HyperbolicFunctionsInput {
  return {
    mode: 'hyperbolic',
    value: '',
    precision: 6,
    graphFn: 'sinh',
  };
}
