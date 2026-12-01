/** qSOFA (quick SOFA) Sepsis-3 bedside screen — 0–3 points. */

export type TriState = '' | 'yes' | 'no';

export interface QsofaScoreInput {
  /** Altered mentation: GCS < 15 → point */
  gcsAltered: TriState;
  /** RR ≥ 22 → point */
  rrHigh: TriState;
  /** SBP ≤ 100 → point */
  sbpLow: TriState;
}

export interface QsofaScoreResult {
  score: number;
  gcsPoints: number;
  rrPoints: number;
  sbpPoints: number;
  interpretation: string;
  disclaimer: string;
}

export type QsofaScoreFieldErrors = Record<string, never>;

export function createDefaultInput(): QsofaScoreInput {
  return { gcsAltered: '', rrHigh: '', sbpLow: '' };
}

export function createEmptyInput(): QsofaScoreInput {
  return createDefaultInput();
}

export function inputsEqual(a: QsofaScoreInput, b: QsofaScoreInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
