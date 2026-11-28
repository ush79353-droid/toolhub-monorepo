/** Virginia Apgar newborn score — educational. */

export type ApgarPoints = 0 | 1 | 2 | null;

export interface ApgarScoreInput {
  appearance: ApgarPoints;
  pulse: ApgarPoints;
  grimace: ApgarPoints;
  activity: ApgarPoints;
  respiration: ApgarPoints;
}

export interface ApgarScoreResult {
  total: number;
  interpretation: string;
  disclaimer: string;
  sourceNote: string;
}

export type ApgarScoreFieldErrors = {
  form?: string;
  appearance?: string;
  pulse?: string;
  grimace?: string;
  activity?: string;
  respiration?: string;
};

export function createDefaultInput(): ApgarScoreInput {
  return {
    appearance: null,
    pulse: null,
    grimace: null,
    activity: null,
    respiration: null,
  };
}

export function createEmptyInput(): ApgarScoreInput {
  return createDefaultInput();
}

export function inputsEqual(a: ApgarScoreInput, b: ApgarScoreInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
