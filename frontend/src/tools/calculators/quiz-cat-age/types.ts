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

export interface QuizCatAgeInput {
  answers: QuizAnswers;
  showExplanations: boolean;
}

export interface QuizCatAgeResult {
  complete: boolean;
  score: number | null;
  maxScore: number;
  formattedScore: string;
}

export function createDefaultInput(): QuizCatAgeInput {
  return {
    answers: { q1: null, q2: null, q3: null, q4: null, q5: null },
    showExplanations: false,
  };
}

export function createEmptyInput(): QuizCatAgeInput {
  return createDefaultInput();
}

export function hasQuizChanges(input: QuizCatAgeInput): boolean {
  return (
    Object.values(input.answers).some((a) => a !== null) ||
    input.showExplanations
  );
}
