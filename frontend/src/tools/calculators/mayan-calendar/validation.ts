import { generateMayanResult } from './calculation';
import {
  CORRELATIONS,
  type CorrelationId,
  type MayanCalendarInput,
  type MayanCalendarResult,
  type MayanFieldErrors,
} from './types';

const CORR_IDS = new Set(CORRELATIONS.map((c) => c.id));

export function evaluateMayanCalendar(input: MayanCalendarInput): {
  errors: MayanFieldErrors;
  result: MayanCalendarResult | null;
} {
  const errors: MayanFieldErrors = {};
  const raw = input.gregorianDate.trim();

  if (!CORR_IDS.has(input.correlationId)) {
    errors.correlationId = 'Unknown correlation constant.';
  }

  if (raw === '') {
    errors.gregorianDate = 'Please select a Gregorian date.';
    return { errors, result: null };
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    errors.gregorianDate = 'Use YYYY-MM-DD format.';
    return { errors, result: null };
  }

  if (errors.correlationId) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateMayanResult(
        raw,
        input.correlationId as CorrelationId
      ),
    };
  } catch {
    errors.gregorianDate =
      'Enter a valid Gregorian calendar date (years 1–9999).';
    return { errors, result: null };
  }
}
