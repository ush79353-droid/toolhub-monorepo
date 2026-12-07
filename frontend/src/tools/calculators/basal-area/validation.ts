import { calculateBasalArea } from './calculation';
import type {
  BasalAreaFieldErrors,
  BasalAreaInput,
  BasalAreaResult,
} from './types';

export interface BasalAreaValidation {
  isValid: boolean;
  errors: BasalAreaFieldErrors;
  result: BasalAreaResult | null;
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

export function validateBasalAreaInput(
  input: BasalAreaInput,
): BasalAreaValidation {
  const dbh = parseNum(input.dbhCm);
  const countRaw =
    input.mode === 'one' ? { value: 1, blank: false, invalid: false } : parseNum(input.treeCount);

  if (dbh.blank || (input.mode === 'many' && countRaw.blank)) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BasalAreaFieldErrors = {};
  if (dbh.invalid || dbh.value === null || !(dbh.value > 0)) {
    errors.dbhCm = 'Enter a positive DBH in cm.';
  }
  if (input.mode === 'many') {
    if (
      countRaw.invalid ||
      countRaw.value === null ||
      !Number.isInteger(countRaw.value) ||
      !(countRaw.value >= 1)
    ) {
      errors.treeCount = 'Enter a whole number of trees ≥ 1.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBasalArea({
      dbhCm: dbh.value!,
      treeCount: input.mode === 'one' ? 1 : countRaw.value!,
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
