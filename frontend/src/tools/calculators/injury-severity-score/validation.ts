import { calculateIss } from './calculation';
import type { IssFieldErrors, IssInput, IssResult } from './types';

export interface IssValidation {
  errors: IssFieldErrors;
  result: IssResult | null;
}

export function validateIssInput(input: IssInput): IssValidation {
  return { errors: {}, result: calculateIss(input) };
}
