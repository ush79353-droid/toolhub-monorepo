import {
  NATURAL_LOG_BASE,
  calculateShannonDiversityIndex,
} from './calculation';
import type {
  ShannonDiversityIndexFieldErrors,
  ShannonDiversityIndexInput,
  ShannonDiversityIndexResult,
} from './types';

export function validateShannonDiversityIndexInput(
  input: ShannonDiversityIndexInput,
): {
  errors: ShannonDiversityIndexFieldErrors;
  result: ShannonDiversityIndexResult | null;
} {
  const errors: ShannonDiversityIndexFieldErrors = {};
  const abundances: number[] = [];

  for (const raw of input.populations) {
    const t = raw.trim();
    if (t === '') continue;
    const n = Number(t);
    if (!Number.isFinite(n)) {
      errors.populations = 'Enter valid nonnegative abundances.';
      return { errors, result: null };
    }
    if (n < 0) {
      errors.populations = 'Abundances cannot be negative.';
      return { errors, result: null };
    }
    abundances.push(n);
  }

  if (abundances.length === 0) {
    errors.form = 'Enter some values!';
    return { errors, result: null };
  }

  let base = NATURAL_LOG_BASE;
  if (!input.useNaturalLog) {
    const b = Number(input.logBase.trim());
    if (!Number.isFinite(b) || b <= 0 || b === 1) {
      errors.logBase = 'Log base must be positive and not 1.';
      return { errors, result: null };
    }
    base = b;
  }

  return {
    errors,
    result: calculateShannonDiversityIndex(abundances, base, 3),
  };
}
