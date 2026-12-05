export type BasdaiSelect = '' | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10';

export type BasdaiQuestion = 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'q6';

export interface BasdaiInput {
  q1: BasdaiSelect;
  q2: BasdaiSelect;
  q3: BasdaiSelect;
  q4: BasdaiSelect;
  q5: BasdaiSelect;
  q6: BasdaiSelect;
}

export type BasdaiBand = 'controlled' | 'active' | 'incomplete';

export interface BasdaiResult {
  score: number;
  band: BasdaiBand;
  bandLabel: string;
  formattedScore: string;
  disclaimer: string;
}

export type BasdaiFieldErrors = {
  form?: string;
};

export function createDefaultInput(): BasdaiInput {
  return { q1: '', q2: '', q3: '', q4: '', q5: '', q6: '' };
}

export function createEmptyInput(): BasdaiInput {
  return createDefaultInput();
}

export function inputsEqual(a: BasdaiInput, b: BasdaiInput): boolean {
  return (
    a.q1 === b.q1 &&
    a.q2 === b.q2 &&
    a.q3 === b.q3 &&
    a.q4 === b.q4 &&
    a.q5 === b.q5 &&
    a.q6 === b.q6
  );
}
