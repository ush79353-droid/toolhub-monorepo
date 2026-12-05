import { MAX_QUESTION_CHARS, type YesNoFieldErrors } from './types';

export function validateQuestion(question: string): YesNoFieldErrors {
  const errors: YesNoFieldErrors = {};
  const codePoints = [...question].length;
  if (codePoints > MAX_QUESTION_CHARS) {
    errors.question = `Question exceeds ${MAX_QUESTION_CHARS} characters. Shorten it — nothing was truncated automatically.`;
  }
  return errors;
}

export function normalizeQuestion(question: string): string {
  // Preserve content; trim only for association — keep raw in input field
  return question;
}
