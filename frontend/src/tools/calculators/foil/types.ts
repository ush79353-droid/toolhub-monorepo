/**
 * FOIL Calculator — multiply two binomials; optional reverse factoring.
 */

export type FoilMode = 'linear' | 'general' | 'reverse';

export const MODE_LABELS: Record<FoilMode, string> = {
  linear: 'Linear binomials',
  general: 'General binomial expressions',
  reverse: 'Reverse FOIL',
};

export const MODEL_NOTE =
  'FOIL multiplies two binomials (First, Outer, Inner, Last) then combines like terms. Reverse FOIL factors a quadratic when possible.';

export const DISCLAIMER =
  'Educational algebra helper. General mode parses simple binomials with letter variables (no exponents beyond ^n on a single letter). Reverse FOIL factors over rationals only.';

export interface FoilInput {
  mode: FoilMode;
  a: string;
  b: string;
  c: string;
  d: string;
  expr1: string;
  expr2: string;
  revA: string;
  revB: string;
  revC: string;
}

export interface FoilBreakdownRow {
  label: 'First' | 'Outer' | 'Inner' | 'Last';
  calculation: string;
  result: string;
}

export interface FoilResult {
  mode: FoilMode;
  productDisplay: string;
  expanded: string;
  combinedBeforeSimplify: string;
  breakdown: readonly FoilBreakdownRow[];
  verified: boolean;
  verificationNote: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  factorable?: boolean;
}

export type FoilFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
  d?: string;
  expr1?: string;
  expr2?: string;
  revA?: string;
  revB?: string;
  revC?: string;
};

export function createDefaultInput(): FoilInput {
  return {
    mode: 'linear',
    a: '2',
    b: '3',
    c: '1',
    d: '4',
    expr1: '2x+3',
    expr2: 'x+4',
    revA: '1',
    revB: '7',
    revC: '12',
  };
}

export function createBlankInput(): FoilInput {
  return {
    mode: 'linear',
    a: '',
    b: '',
    c: '',
    d: '',
    expr1: '',
    expr2: '',
    revA: '',
    revB: '',
    revC: '',
  };
}
