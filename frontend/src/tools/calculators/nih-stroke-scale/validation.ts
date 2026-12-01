import { calculateNihss } from './calculation';
import type { NihssFieldErrors, NihssInput, NihssResult } from './types';

export interface NihssValidation {
  errors: NihssFieldErrors;
  result: NihssResult | null;
}

export function validateNihssInput(input: NihssInput): NihssValidation {
  return { errors: {}, result: calculateNihss(input) };
}
