import { calculateFagerstrom } from './calculation';
import type {
  FagerstromFieldErrors,
  FagerstromInput,
  FagerstromResult,
} from './types';

export interface FagerstromValidation {
  errors: FagerstromFieldErrors;
  result: FagerstromResult | null;
}

/** All FTND items are radio selections with defaults — always scorable. */
export function validateFagerstromInput(
  input: FagerstromInput,
): FagerstromValidation {
  return { errors: {}, result: calculateFagerstrom(input) };
}
