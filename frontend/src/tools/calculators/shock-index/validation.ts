import { calculateShockIndex } from './calculation';
import type {
  ShockIndexFieldErrors,
  ShockIndexInput,
  ShockIndexResult,
} from './types';

export interface ShockIndexValidation {
  errors: ShockIndexFieldErrors;
  result: ShockIndexResult | null;
}

function parsePos(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return NaN;
  return n;
}

export function validateShockIndexInput(
  input: ShockIndexInput,
): ShockIndexValidation {
  const errors: ShockIndexFieldErrors = {};
  const hr = parsePos(input.hrRaw);
  const sbp = parsePos(input.sbpRaw);
  const dbp = parsePos(input.dbpRaw);
  const age = parsePos(input.ageRaw);

  if (input.hrRaw.trim() === '' && input.sbpRaw.trim() === '') {
    return { errors: {}, result: null };
  }

  if (hr === null) errors.hrRaw = 'Enter heart rate.';
  else if (Number.isNaN(hr)) errors.hrRaw = 'Heart rate must be positive.';

  if (sbp === null) errors.sbpRaw = 'Enter systolic BP.';
  else if (Number.isNaN(sbp))
    errors.sbpRaw = 'Systolic BP must be positive (denominator).';

  if (input.showModified && input.dbpRaw.trim() !== '') {
    if (Number.isNaN(dbp!) || dbp === null)
      errors.dbpRaw = 'Diastolic BP must be positive.';
  }

  if (input.showAge && input.ageRaw.trim() !== '') {
    if (Number.isNaN(age!) || age === null)
      errors.ageRaw = 'Age must be a positive number of years.';
  }

  if (Object.keys(errors).length > 0 || hr === null || sbp === null) {
    return { errors, result: null };
  }

  return {
    errors: {},
    result: calculateShockIndex({
      hr,
      sbp,
      dbp:
        input.showModified && input.dbpRaw.trim() !== '' && dbp != null
          ? dbp
          : null,
      ageYears:
        input.showAge && input.ageRaw.trim() !== '' && age != null
          ? age
          : null,
    }),
  };
}
