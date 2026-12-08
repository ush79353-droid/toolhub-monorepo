import { calculateBooksVsEbooks } from './calculation';
import type {
  BooksVsEbooksFieldErrors,
  BooksVsEbooksInput,
  BooksVsEbooksResult,
} from './types';

export function validateBooksVsEbooksInput(input: BooksVsEbooksInput): {
  errors: BooksVsEbooksFieldErrors;
  result: BooksVsEbooksResult | null;
} {
  try {
    return { errors: {}, result: calculateBooksVsEbooks(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
