import { calculateRoofTruss, DEFAULT_SPACING_M } from './calculation';
import type {
  RoofTrussFieldErrors,
  RoofTrussInput,
  RoofTrussResult,
} from './types';

export interface RoofTrussValidation {
  isValid: boolean;
  errors: RoofTrussFieldErrors;
  result: RoofTrussResult | null;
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

export function validateRoofTrussInput(
  input: RoofTrussInput,
): RoofTrussValidation {
  if (input.goal === 'trussCount') {
    const L = parseNum(input.roofLengthM);
    const s = parseNum(input.spacingM);
    const p = parseNum(input.trussPrice);
    const rate = parseNum(input.installRate);
    const dur = parseNum(input.installDuration);

    if (L.blank) return { isValid: false, errors: {}, result: null };

    const errors: RoofTrussFieldErrors = {};
    if (L.invalid || L.value === null || !(L.value > 0)) {
      errors.roofLengthM = 'Enter a positive roof length.';
    }
    let spacingM = DEFAULT_SPACING_M;
    if (!s.blank) {
      if (s.invalid || s.value === null || !(s.value > 0)) {
        errors.spacingM = 'Enter a positive spacing.';
      } else spacingM = s.value;
    }

    let trussPrice: number | null = null;
    if (!p.blank) {
      if (p.invalid || p.value === null || p.value < 0) {
        errors.trussPrice = 'Enter a non-negative price.';
      } else trussPrice = p.value;
    }

    let installRate: number | null = null;
    let installDuration: number | null = null;
    let includeInstall = false;
    if (input.includeInstall && !rate.blank && !dur.blank) {
      includeInstall = true;
      if (rate.invalid || rate.value === null || rate.value < 0) {
        errors.installRate = 'Enter a non-negative rate.';
      } else installRate = rate.value;
      if (dur.invalid || dur.value === null || !(dur.value > 0)) {
        errors.installDuration = 'Enter a positive duration.';
      } else installDuration = dur.value;
    } else if (input.includeInstall && (!rate.blank || !dur.blank)) {
      if (rate.blank || rate.invalid || rate.value === null || rate.value < 0) {
        errors.installRate = 'Enter a non-negative rate.';
      } else installRate = rate.value;
      if (
        dur.blank ||
        dur.invalid ||
        dur.value === null ||
        !(dur.value > 0)
      ) {
        errors.installDuration = 'Enter a positive duration.';
      } else installDuration = dur.value;
    }

    if (Object.keys(errors).length > 0) {
      return { isValid: false, errors, result: null };
    }

    try {
      const result = calculateRoofTruss({
        goal: 'trussCount',
        roofLengthM: L.value!,
        spacingM,
        includeInstall,
        trussPrice,
        installRate,
        installDuration,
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
    run.blank || (input.basis === 'rise' ? rise.blank : pitch.blank);
  if (missing) return { isValid: false, errors: {}, result: null };

  const errors: RoofTrussFieldErrors = {};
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
    const result = calculateRoofTruss({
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
