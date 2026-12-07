/**
 * Omni Dog Size Quiz scoring — five MCQs; correct options score 1 each.
 * https://www.omnicalculator.com/biology/dog-size-quiz
 */

import {
  DOG_SIZE_QUIZ_MAX,
  DOG_SIZE_QUIZ_QUESTIONS,
  type DogSizeQuizAnswerId,
  type DogSizeQuizQuestionId,
} from './questions';
import type {
  DogSizeQuizAnswers,
  DogSizeQuizInput,
  DogSizeQuizResult,
} from './types';

export function isQuizComplete(answers: DogSizeQuizAnswers): boolean {
  return DOG_SIZE_QUIZ_QUESTIONS.every((q) => answers[q.id] !== null);
}

export function scoreQuizAnswers(answers: DogSizeQuizAnswers): number {
  let score = 0;
  for (const q of DOG_SIZE_QUIZ_QUESTIONS) {
    if (answers[q.id] === q.correctAnswer) score += 1;
  }
  return score;
}

export function calculateDogSizeQuiz(
  input: DogSizeQuizInput,
): DogSizeQuizResult {
  if (!isQuizComplete(input.answers)) {
    return {
      complete: false,
      score: null,
      maxScore: DOG_SIZE_QUIZ_MAX,
      formattedScore: `/${DOG_SIZE_QUIZ_MAX}`,
    };
  }
  const score = scoreQuizAnswers(input.answers);
  return {
    complete: true,
    score,
    maxScore: DOG_SIZE_QUIZ_MAX,
    formattedScore: `${score}/${DOG_SIZE_QUIZ_MAX}`,
  };
}

export function isCorrectAnswer(
  questionId: DogSizeQuizQuestionId,
  answer: DogSizeQuizAnswerId | null,
): boolean {
  if (answer === null) return false;
  const q = DOG_SIZE_QUIZ_QUESTIONS.find((item) => item.id === questionId);
  return q ? q.correctAnswer === answer : false;
}
