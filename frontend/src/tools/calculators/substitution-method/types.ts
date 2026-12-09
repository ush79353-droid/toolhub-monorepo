/**
 * Substitution Method Calculator — 2×2 systems via substitution.
 */

export const MODEL_NOTE =
  'Enter a₁x + b₁y = c₁ and a₂x + b₂y = c₂. One variable is isolated and substituted into the other equation.';

export const DISCLAIMER =
  'Educational 2×2 substitution helper. Determinant checks classify unique / infinite / no-solution cases; steps follow algebraic substitution.';

export type SolutionKind = 'unique' | 'infinite' | 'none';

export interface SubstitutionInput {
  a1: string;
  b1: string;
  c1: string;
  a2: string;
  b2: string;
  c2: string;
  precision: number;
}

export interface SubstitutionResult {
  a1: number;
  b1: number;
  c1: number;
  a2: number;
  b2: number;
  c2: number;
  delta: number;
  deltaX: number;
  deltaY: number;
  kind: SolutionKind;
  kindLabel: string;
  x: number | null;
  y: number | null;
  formattedX: string | null;
  formattedY: string | null;
  eq1: string;
  eq2: string;
  isolatedVar: 'x' | 'y' | null;
  isolatedFrom: 1 | 2 | null;
  precision: number;
  primaryResult: string;
  verification: string | null;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type SubFieldErrors = {
  form?: string;
  a1?: string;
  b1?: string;
  c1?: string;
  a2?: string;
  b2?: string;
  c2?: string;
};

export function createDefaultInput(): SubstitutionInput {
  return {
    a1: '2',
    b1: '3',
    c1: '12',
    a2: '1',
    b2: '-1',
    c2: '1',
    precision: 4,
  };
}

export function createBlankInput(): SubstitutionInput {
  return {
    a1: '',
    b1: '',
    c1: '',
    a2: '',
    b2: '',
    c2: '',
    precision: 4,
  };
}
