import { QUIZ_MAX_SCORE, QUIZ_QUESTIONS } from './questions';
import type {
  QuizAnswerId,
  QuizAnswers,
  QuizCatAgeInput,
  QuizCatAgeResult,
  QuizQuestionId,
} from './types';

export function isQuizComplete(answers: QuizAnswers): boolean {
  return QUIZ_QUESTIONS.every((q) => answers[q.id] !== null);
}

export function scoreQuizAnswers(answers: QuizAnswers): number {
  let score = 0;
  for (const q of QUIZ_QUESTIONS) {
    if (answers[q.id] === q.correctAnswer) score += 1;
  }
  return score;
}

export function calculateQuizResult(input: QuizCatAgeInput): QuizCatAgeResult {
  if (!isQuizComplete(input.answers)) {
    return {
      complete: false,
      score: null,
      maxScore: QUIZ_MAX_SCORE,
      formattedScore: `/${QUIZ_MAX_SCORE}`,
    };
  }
  const score = scoreQuizAnswers(input.answers);
  return {
    complete: true,
    score,
    maxScore: QUIZ_MAX_SCORE,
    formattedScore: `${score}/${QUIZ_MAX_SCORE}`,
  };
}

export function isCorrectAnswer(
  questionId: QuizQuestionId,
  answer: QuizAnswerId | null,
): boolean {
  if (answer === null) return false;
  const q = QUIZ_QUESTIONS.find((item) => item.id === questionId);
  return q ? q.correctAnswer === answer : false;
}
