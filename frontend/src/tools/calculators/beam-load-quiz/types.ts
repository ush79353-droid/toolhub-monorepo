/** Beam Balance Challenge quiz (Omni educational worksheet). */

export interface BeamLoadQuizInput {
  answers: (string | null)[];
  showAsYouGo: boolean;
  submitted: boolean;
}

export interface BeamLoadQuizResult {
  score: number;
  total: number;
  allAnswered: boolean;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BeamLoadQuizFieldErrors = {
  form?: string;
};

export function createDefaultInput(): BeamLoadQuizInput {
  return {
    answers: [null, null, null, null, null],
    showAsYouGo: false,
    submitted: false,
  };
}

export function createEmptyInput(): BeamLoadQuizInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: BeamLoadQuizInput,
  b: BeamLoadQuizInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
