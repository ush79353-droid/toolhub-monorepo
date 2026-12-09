/**
 * Bessel Function Calculator — Jν / Yν for real and complex arguments.
 */

export type NumberMode = 'real' | 'complex';

export const MODEL_NOTE =
  'Evaluates Bessel Jₙ(x) and Yₙ(x) (and derivatives via recurrence). Real Y requires x > 0. Complex mode uses a complex series / connection formulas.';

export const DISCLAIMER =
  'Educational special-function evaluation. Extreme |x|, |n|, or branch-cut neighborhoods may lose precision; verify critical values independently.';

export interface BesselFunctionInput {
  mode: NumberMode;
  order: string;
  x: string;
  realPart: string;
  imagPart: string;
}

export interface ComplexValue {
  re: number;
  im: number;
}

export interface BesselFunctionResult {
  mode: NumberMode;
  order: number;
  xLabel: string;
  j: ComplexValue;
  y: ComplexValue | null;
  jPrime: ComplexValue | null;
  yPrime: ComplexValue | null;
  formattedJ: string;
  formattedY: string;
  formattedJPrime: string;
  formattedYPrime: string;
  yUnavailableReason: string | null;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type BesselFunctionFieldErrors = {
  form?: string;
  order?: string;
  x?: string;
  realPart?: string;
  imagPart?: string;
};

export function createDefaultInput(): BesselFunctionInput {
  return {
    mode: 'real',
    order: '0',
    x: '1',
    realPart: '1',
    imagPart: '0',
  };
}

export function createBlankInput(): BesselFunctionInput {
  return {
    mode: 'real',
    order: '',
    x: '',
    realPart: '',
    imagPart: '',
  };
}
