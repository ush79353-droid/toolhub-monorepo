import type { CatTraitId, QuestionId } from './questions';

export type CatculatorAnswers = Record<QuestionId, string | null>;

export interface CatculatorInput {
  answers: CatculatorAnswers;
}

export interface CatculatorTraitScore {
  traitId: CatTraitId;
  label: string;
  count: number;
  percent: number;
}

export interface CatculatorResult {
  complete: boolean;
  primaryTraitId: CatTraitId | null;
  headline: string | null;
  traitBullets: readonly string[];
  scores: readonly CatculatorTraitScore[];
}

export function createDefaultInput(): CatculatorInput {
  return {
    answers: {
      affection: null,
      sleep: null,
      food: null,
      drinking: null,
      vacation: null,
    },
  };
}

export function createEmptyInput(): CatculatorInput {
  return createDefaultInput();
}

export function hasCatculatorChanges(input: CatculatorInput): boolean {
  return Object.values(input.answers).some((a) => a !== null);
}
