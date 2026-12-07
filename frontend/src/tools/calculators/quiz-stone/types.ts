export type QuizAnswerId = 'A' | 'B' | 'C';

export type QuizQuestionId = 'q1' | 'q2' | 'q3' | 'q4' | 'q5';

export interface QuizOption {
  id: QuizAnswerId;
  label: string;
}

export interface QuizQuestion {
  id: QuizQuestionId;
  number: number;
  prompt: string;
  options: readonly QuizOption[];
  correctAnswer: QuizAnswerId;
  explanation: string;
}

export type QuizAnswers = Record<QuizQuestionId, QuizAnswerId | null>;

export interface QuizStoneInput {
  answers: QuizAnswers;
  showExplanations: boolean;
}

export interface QuizStoneResult {
  complete: boolean;
  score: number | null;
  maxScore: number;
  formattedScore: string;
}

export type QuizStoneFieldErrors = { form?: string };

export function createDefaultInput(): QuizStoneInput {
  return {
    answers: { q1: null, q2: null, q3: null, q4: null, q5: null },
    showExplanations: false,
  };
}

export function createEmptyInput(): QuizStoneInput {
  return createDefaultInput();
}

export function hasQuizChanges(input: QuizStoneInput): boolean {
  return (
    Object.values(input.answers).some((a) => a !== null) ||
    input.showExplanations
  );
}

export function inputsEqual(a: QuizStoneInput, b: QuizStoneInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
