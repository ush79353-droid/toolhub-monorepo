import type {
  DogSizeQuizAnswerId,
  DogSizeQuizQuestionId,
} from './questions';

export type { DogSizeQuizAnswerId, DogSizeQuizQuestionId };

export type DogSizeQuizAnswers = Record<
  DogSizeQuizQuestionId,
  DogSizeQuizAnswerId | null
>;

export interface DogSizeQuizInput {
  answers: DogSizeQuizAnswers;
  showExplanations: boolean;
}

export interface DogSizeQuizResult {
  complete: boolean;
  score: number | null;
  maxScore: number;
  formattedScore: string;
}

export type DogSizeQuizFieldErrors = { form?: string };

export function createDefaultInput(): DogSizeQuizInput {
  return {
    answers: { q1: null, q2: null, q3: null, q4: null, q5: null },
    showExplanations: false,
  };
}

export function createEmptyInput(): DogSizeQuizInput {
  return createDefaultInput();
}

export function hasQuizChanges(input: DogSizeQuizInput): boolean {
  return (
    Object.values(input.answers).some((a) => a !== null) ||
    input.showExplanations
  );
}
