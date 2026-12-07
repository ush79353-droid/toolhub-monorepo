import { calculateRafterLength } from './calculation';
import type {
  RafterLengthFieldErrors,
  RafterLengthInput,
  RafterLengthResult,
} from './types';

export interface RafterLengthValidation {
  isValid: boolean;
  errors: RafterLengthFieldErrors;
  result: RafterLengthResult | null;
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

export function validateRafterLengthInput(
  input: RafterLengthInput,
): RafterLengthValidation {
  if (input.goal === 'trussCount') {
    const L = parseNum(input.roofLengthM);
    const s = parseNum(input.spacingM);
    const p = parseNum(input.trussPrice);
    if (L.blank || s.blank) {
      return { isValid: false, errors: {}, result: null };
    }
    const errors: RafterLengthFieldErrors = {};
    if (L.invalid || L.value === null || !(L.value > 0)) {
      errors.roofLengthM = 'Enter a positive roof length.';
    }
    if (s.invalid || s.value === null || !(s.value > 0)) {
      errors.spacingM = 'Enter a positive on-center spacing.';
    }
    let trussPrice: number | null = null;
    if (!p.blank) {
      if (p.invalid || p.value === null || p.value < 0) {
        errors.trussPrice = 'Enter a non-negative price.';
      } else trussPrice = p.value;
    }
    if (Object.keys(errors).length > 0) {
      return { isValid: false, errors, result: null };
    }
    try {
      const result = calculateRafterLength({
        goal: 'trussCount',
        roofLengthM: L.value!,
        spacingM: s.value!,
        trussPrice,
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

  const run = parseNum(input.runM);
  const rise = parseNum(input.riseM);
  const pitch = parseNum(input.pitchPercent);

  const missing =
    run.blank ||
    (input.basis === 'rise' ? rise.blank : pitch.blank);
  if (missing) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RafterLengthFieldErrors = {};
  if (run.invalid || run.value === null || !(run.value > 0)) {
    errors.runM = 'Enter a positive run.';
  }
  if (input.basis === 'rise') {
    if (rise.invalid || rise.value === null || !(rise.value > 0)) {
      errors.riseM = 'Enter a positive rise.';
    }
  } else if (pitch.invalid || pitch.value === null || !(pitch.value > 0)) {
    errors.pitchPercent = 'Enter a positive pitch percent.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRafterLength({
      goal: 'rafterLength',
      basis: input.basis,
      riseM: rise.value,
      runM: run.value!,
      pitchPercent: pitch.value,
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
