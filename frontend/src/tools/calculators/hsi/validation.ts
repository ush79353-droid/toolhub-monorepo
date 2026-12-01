import { calculateHsi } from './calculation';
import type { HsiFieldErrors, HsiInput, HsiResult } from './types';

export interface HsiValidation {
  errors: HsiFieldErrors;
  result: HsiResult | null;
}

export function validateHsiInput(input: HsiInput): HsiValidation {
  return { errors: {}, result: calculateHsi(input) };
}
