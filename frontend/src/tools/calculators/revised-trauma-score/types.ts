/** Revised Trauma Score (Champion) — coded 0–4 + weighted RTS. */

export type CodeOrEmpty = '' | '0' | '1' | '2' | '3' | '4';

export interface RevisedTraumaScoreInput {
  gcsCode: CodeOrEmpty;
  sbpCode: CodeOrEmpty;
  rrCode: CodeOrEmpty;
}

export interface RevisedTraumaScoreResult {
  weightedRts: number;
  triageRts: number;
  gcsCode: number;
  sbpCode: number;
  rrCode: number;
  formulaNote: string;
  disclaimer: string;
}

export type RevisedTraumaScoreFieldErrors = {
  gcsCode?: string;
  sbpCode?: string;
  rrCode?: string;
};

export function createDefaultInput(): RevisedTraumaScoreInput {
  return { gcsCode: '', sbpCode: '', rrCode: '' };
}

export function createEmptyInput(): RevisedTraumaScoreInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: RevisedTraumaScoreInput,
  b: RevisedTraumaScoreInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
