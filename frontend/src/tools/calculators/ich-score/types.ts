/** ICH Score (Hemphill) — 0–6. */

export interface IchScoreInput {
  ageRaw: string;
  gcsRaw: string;
  volumeMlRaw: string;
  intraventricular: boolean;
  infratentorial: boolean;
}

export interface IchScoreResult {
  totalScore: number;
  gcsPoints: number;
  agePoints: number;
  volumePoints: number;
  ivhPoints: number;
  infratentorialPoints: number;
  mortality30DayPercent: number | null;
  mortalityNote: string;
  disclaimer: string;
  sourceNote: string;
}

export type IchScoreFieldErrors = {
  ageRaw?: string;
  gcsRaw?: string;
  volumeMlRaw?: string;
};

export function createDefaultInput(): IchScoreInput {
  return {
    ageRaw: '',
    gcsRaw: '',
    volumeMlRaw: '',
    intraventricular: false,
    infratentorial: false,
  };
}

export function createEmptyInput(): IchScoreInput {
  return createDefaultInput();
}

export function inputsEqual(a: IchScoreInput, b: IchScoreInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
