import { calculateRoundPen } from './calculation';
import type {
  RoundPenFieldErrors,
  RoundPenInput,
  RoundPenResult,
} from './types';

export interface RoundPenValidation {
  isValid: boolean;
  errors: RoundPenFieldErrors;
  result: RoundPenResult | null;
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

export function validateRoundPenInput(
  input: RoundPenInput,
): RoundPenValidation {
  const d = parseNum(input.diameterM);
  const c = parseNum(input.circumferenceM);
  const L = parseNum(input.panelLengthM);
  const n = parseNum(input.panelCount);

  const hasSize = !d.blank || !c.blank;
  const hasPanel = !L.blank || !n.blank;
  if (!hasSize || !hasPanel) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RoundPenFieldErrors = {};
  if (!d.blank && (d.invalid || d.value === null || !(d.value > 0))) {
    errors.diameterM = 'Enter a positive diameter.';
  }
  if (!c.blank && (c.invalid || c.value === null || !(c.value > 0))) {
    errors.circumferenceM = 'Enter a positive circumference.';
  }
  if (!L.blank && (L.invalid || L.value === null || !(L.value > 0))) {
    errors.panelLengthM = 'Enter a positive panel length.';
  }
  if (
    !n.blank &&
    (n.invalid ||
      n.value === null ||
      !(n.value > 0) ||
      !Number.isInteger(n.value))
  ) {
    errors.panelCount = 'Enter a positive whole panel count.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRoundPen({
      diameterM: d.value,
      circumferenceM: c.value,
      panelLengthM: L.value,
      panelCount: n.value,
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
