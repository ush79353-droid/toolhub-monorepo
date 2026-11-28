import { calculateDudit } from './calculation';
import type { DuditFieldErrors, DuditInput, DuditResult } from './types';

export interface DuditValidation {
  errors: DuditFieldErrors;
  result: DuditResult | null;
}

const Qs = [
  'q1',
  'q2',
  'q3',
  'q4',
  'q5',
  'q6',
  'q7',
  'q8',
  'q9',
  'q10',
  'q11',
] as const;

export function validateDuditInput(input: DuditInput): DuditValidation {
  const errors: DuditFieldErrors = {};
  for (const q of Qs) {
    if (input[q] == null) {
      errors[q] = 'Select an answer.';
    }
  }
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }
  return { errors: {}, result: calculateDudit(input) };
}
