/**
 * Error Function Calculator — erf / erfc / erfinv / erfcinv.
 */

export type ErrorFunctionMode = 'erf' | 'erfc' | 'erfinv' | 'erfcinv';

export const MODE_LABELS: Record<ErrorFunctionMode, string> = {
  erf: 'Error function (erf)',
  erfinv: 'Inverse error function (erf⁻¹)',
  erfc: 'Complementary error function (erfc)',
  erfcinv: 'Inverse complementary error function (erfc⁻¹)',
};

export const MODE_FORMULAS: Record<ErrorFunctionMode, string> = {
  erf: 'erf(x) = (2/√π) ∫₀ˣ e^(−t²) dt',
  erfinv: 'y = erf⁻¹(x)  ⇔  erf(y) = x',
  erfc: 'erfc(x) = 1 − erf(x) = (2/√π) ∫ₓ^∞ e^(−t²) dt',
  erfcinv: 'y = erfc⁻¹(x)  ⇔  erfc(y) = x',
};

export const MODEL_NOTE =
  'Choose erf, erfc, erf⁻¹, or erfc⁻¹. Inverse modes require open domains (−1, 1) and (0, 2) respectively.';

export const DISCLAIMER =
  'Educational special-function helper. Results use standard numerical approximations (Abramowitz & Stegun erf / Newton-refined inverses). Extremely large |x| saturate toward asymptotic limits.';

export interface ErrorFunctionInput {
  mode: ErrorFunctionMode;
  value: string;
}

export interface GraphPoint {
  x: number;
  y: number;
}

export interface ErrorFunctionTableRow {
  x: number;
  erf: number;
  erfc: number;
  erfFormatted: string;
  erfcFormatted: string;
}

export interface ErrorFunctionResult {
  mode: ErrorFunctionMode;
  input: number;
  output: number;
  formattedInput: string;
  formattedOutput: string;
  formula: string;
  modeLabel: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  graphPoints: readonly GraphPoint[];
  highlight: GraphPoint | null;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export type ErrorFunctionFieldErrors = {
  form?: string;
  value?: string;
};

export function createDefaultInput(): ErrorFunctionInput {
  return {
    mode: 'erf',
    value: '1',
  };
}

export function createBlankInput(): ErrorFunctionInput {
  return {
    mode: 'erf',
    value: '',
  };
}
