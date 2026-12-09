/**
 * Perfect Square Trinomial Calculator — ax² + bx + c.
 */

export const MODEL_NOTE =
  'This calculator checks if the trinomial is a perfect square. Enter a, b, and c for ax² + bx + c.';

export const DISCLAIMER =
  'Educational algebra helper. A real perfect-square trinomial needs a > 0 and discriminant D = b² − 4ac = 0.';

export type PerfectSquareStatus =
  | 'perfect'
  | 'not-perfect'
  | 'not-quadratic'
  | 'negative-leading';

export interface PerfectSquareTrinomialInput {
  a: string;
  b: string;
  c: string;
}

export interface PerfectSquareTrinomialResult {
  a: number;
  b: number;
  c: number;
  polynomial: string;
  discriminant: number;
  status: PerfectSquareStatus;
  isPerfect: boolean;
  sqrtA: number | null;
  sqrtC: number | null;
  expectedMiddle: number | null;
  middleSign: '+' | '-' | '0' | null;
  factored: string | null;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type PstFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
};

/** Blank defaults — no misleading initial answer (ADR-023 / prompt §6). */
export function createDefaultInput(): PerfectSquareTrinomialInput {
  return { a: '', b: '', c: '' };
}

export function createBlankInput(): PerfectSquareTrinomialInput {
  return { a: '', b: '', c: '' };
}
