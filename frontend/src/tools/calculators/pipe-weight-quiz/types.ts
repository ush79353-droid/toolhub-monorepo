/** Pipe Weight Quiz (Omni educational worksheet). */

export interface PipeWeightQuizInput {
  answers: (string | null)[];
  showAsYouGo: boolean;
  submitted: boolean;
}

export interface PipeWeightQuizResult {
  score: number;
  total: number;
  allAnswered: boolean;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PipeWeightQuizFieldErrors = {
  form?: string;
};

export function createDefaultInput(): PipeWeightQuizInput {
  return {
    answers: [null, null, null, null, null, null, null],
    showAsYouGo: false,
    submitted: false,
  };
}

export function createEmptyInput(): PipeWeightQuizInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: PipeWeightQuizInput,
  b: PipeWeightQuizInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
