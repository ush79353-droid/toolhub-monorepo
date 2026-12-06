import { calculateRampSlope } from './calculation';
import {
  APPLICATION_OPTIONS,
  type RampSlopeFieldErrors,
  type RampSlopeInput,
  type RampSlopeResult,
} from './types';

export interface RampSlopeValidation {
  isValid: boolean;
  errors: RampSlopeFieldErrors;
  result: RampSlopeResult | null;
  derived: Partial<RampSlopeInput>;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateRampSlopeInput(
  input: RampSlopeInput,
): RampSlopeValidation {
  const rise = parseNum(input.riseCm);
  const ratioIn = parseNum(input.ratioN);

  if (rise.blank) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: RampSlopeFieldErrors = {};
  const derived: Partial<RampSlopeInput> = {};

  if (rise.invalid || rise.value === null || !(rise.value > 0)) {
    errors.riseCm = 'Enter a positive rise.';
  }

  const preset = APPLICATION_OPTIONS.find((o) => o.key === input.application);
  let ratioN: number | null = null;
  if (input.application !== 'custom' && preset?.ratioN != null) {
    ratioN = preset.ratioN;
    derived.ratioN = String(ratioN);
  } else if (
    ratioIn.blank ||
    ratioIn.invalid ||
    ratioIn.value === null ||
    !(ratioIn.value > 0)
  ) {
    errors.ratioN = 'Enter a positive rise-to-run denominator n (1:n).';
  } else {
    ratioN = ratioIn.value;
  }

  if (Object.keys(errors).length > 0 || ratioN === null) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const result = calculateRampSlope({
      riseM: rise.value! / 100,
      ratioN,
      rampType: input.rampType,
    });
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
      derived,
    };
  }
}
