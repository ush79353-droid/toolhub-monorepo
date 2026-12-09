/**
 * Gamma Function Calculator — Γ(x) and Γ(a+bi).
 */

export type GammaMode = 'real' | 'complex';

export type DecimalPrecision = 2 | 4 | 6 | 8 | 10 | 12;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  2, 4, 6, 8, 10, 12,
];

export const MODE_LABELS: Record<GammaMode, string> = {
  real: 'Real input',
  complex: 'Complex input',
};

export const MODEL_NOTE =
  'Γ(n) = (n−1)! for positive integers. Poles at 0, −1, −2, …. Precision rounds the displayed float64 result.';

export const DISCLAIMER =
  'Educational special-function helper using the Lanczos approximation with reflection for Re(z) < ½. Float64 limits apply; very large |z| may overflow to Infinity.';

export interface GammaInput {
  mode: GammaMode;
  x: string;
  re: string;
  im: string;
  precision: DecimalPrecision;
}

export interface GraphPoint {
  x: number;
  y: number;
}

export interface GammaResult {
  mode: GammaMode;
  precision: DecimalPrecision;
  inputLabel: string;
  isPole: boolean;
  re: number | null;
  im: number | null;
  magnitude: number | null;
  formattedResult: string;
  primaryResult: string;
  formula: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  highlightX: number | null;
  highlightY: number | null;
}

export type GammaFieldErrors = {
  form?: string;
  x?: string;
  re?: string;
  im?: string;
};

export function createDefaultInput(): GammaInput {
  return {
    mode: 'real',
    x: '5',
    re: '2',
    im: '3',
    precision: 6,
  };
}

export function createBlankInput(): GammaInput {
  return {
    mode: 'real',
    x: '',
    re: '',
    im: '',
    precision: 6,
  };
}
