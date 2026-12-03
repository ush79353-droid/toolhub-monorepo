import { calculateAnniversary, isValidDate } from './calculation';
import type {
  AnniversaryFieldErrors,
  AnniversaryInput,
  AnniversaryResult,
} from './types';
import { localTodayIso } from './types';

export function evaluateAnniversary(
  input: AnniversaryInput,
  asOfIso = localTodayIso()
): {
  errors: AnniversaryFieldErrors;
  result: AnniversaryResult | null;
} {
  const errors: AnniversaryFieldErrors = {};
  const date = input.anniversaryDate.trim();

  if (!date) {
    errors.anniversaryDate = 'Please select an anniversary date.';
  } else if (!isValidDate(date)) {
    errors.anniversaryDate = 'Please enter a valid date.';
  } else if (!isValidDate(asOfIso)) {
    errors.form = 'The selected date could not be processed.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    const result = calculateAnniversary(
      date,
      asOfIso,
      input.anniversaryType,
      input.isWeddingDate
    );
    return { errors, result };
  } catch {
    errors.form = 'Please check your anniversary date.';
    return { errors, result: null };
  }
}
