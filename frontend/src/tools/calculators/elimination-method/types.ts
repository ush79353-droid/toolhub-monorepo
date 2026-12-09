/**
 * Elimination Method Calculator — 2×2 linear systems via elimination.
 */

export type EliminateTarget = 'x' | 'y' | 'auto';

export const ELIMINATE_LABELS: Record<EliminateTarget, string> = {
  auto: 'Automatic',
  x: 'Eliminate x',
  y: 'Eliminate y',
};

export const MODEL_NOTE =
  'Enter coefficients for a₁x + b₁y = c₁ and a₂x + b₂y = c₂. Choose which variable to eliminate, or leave Automatic.';

export const DISCLAIMER =
  'Educational 2×2 elimination helper. Floating-point results may show tiny residuals on verification near dependent systems.';

export type SolutionKind = 'unique' | 'infinite' | 'none';

export interface EliminationInput {
  a1: string;
  b1: string;
  c1: string;
  a2: string;
  b2: string;
  c2: string;
  eliminate: EliminateTarget;
}

export interface LineGraphData {
  /** Slope-intercept when non-vertical: y = mx + k */
  kind: 'slope' | 'vertical' | 'horizontal' | 'invalid';
  m?: number;
  intercept?: number;
  xConst?: number;
  label: string;
}

export interface EliminationResult {
  a1: number;
  b1: number;
  c1: number;
  a2: number;
  b2: number;
  c2: number;
  eliminateRequested: EliminateTarget;
  eliminateUsed: 'x' | 'y';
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
  primaryResult: string;
  verification: string | null;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  line1: LineGraphData;
  line2: LineGraphData;
}

export type EliminationFieldErrors = {
  form?: string;
  a1?: string;
  b1?: string;
  c1?: string;
  a2?: string;
  b2?: string;
  c2?: string;
};

export function createDefaultInput(): EliminationInput {
  return {
    a1: '2',
    b1: '3',
    c1: '12',
    a2: '3',
    b2: '2',
    c2: '13',
    eliminate: 'auto',
  };
}

export function createBlankInput(): EliminationInput {
  return {
    a1: '',
    b1: '',
    c1: '',
    a2: '',
    b2: '',
    c2: '',
    eliminate: 'auto',
  };
}
