import { calculateMutationFrequency } from './calculation';
import type {
  MutationFrequencyFieldErrors,
  MutationFrequencyInput,
  MutationFrequencyResult,
} from './types';

export interface MutationFrequencyValidation {
  isValid: boolean;
  errors: MutationFrequencyFieldErrors;
  result: MutationFrequencyResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateMutationFrequencyInput(
  input: MutationFrequencyInput,
): MutationFrequencyValidation {
  const m = parseNum(input.mutants);
  const n = parseNum(input.cellCulture);
  if (m.blank && n.blank) return { isValid: false, errors: {}, result: null };

  const errors: MutationFrequencyFieldErrors = {};
  if (m.blank || m.invalid || m.value === null || m.value < 0) {
    errors.mutants = 'Enter a non-negative mutant count.';
  }
  if (n.blank || n.invalid || n.value === null || !(n.value > 0)) {
    errors.cellCulture = 'Enter a positive cell culture count.';
  }
  if (Object.keys(errors).length) return { isValid: false, errors, result: null };

  try {
    const result = calculateMutationFrequency({
      mutants: m.value!,
      cellCulture: n.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
