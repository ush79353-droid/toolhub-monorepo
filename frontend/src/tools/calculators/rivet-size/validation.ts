import { calculateRivetSize } from './calculation';
import type {
  RivetSizeFieldErrors,
  RivetSizeInput,
  RivetSizeResult,
} from './types';

export interface RivetSizeValidation {
  isValid: boolean;
  errors: RivetSizeFieldErrors;
  result: RivetSizeResult | null;
  derived: Partial<RivetSizeInput>;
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

export function validateRivetSizeInput(
  input: RivetSizeInput,
): RivetSizeValidation {
  const thickest = parseNum(input.thickestMm);
  const other = parseNum(input.otherPlatesMm);
  const clampIn = parseNum(input.clampingMm);

  if (thickest.blank && other.blank && clampIn.blank) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: RivetSizeFieldErrors = {};
  const derived: Partial<RivetSizeInput> = {};

  if (
    thickest.blank ||
    thickest.invalid ||
    thickest.value === null ||
    !(thickest.value > 0)
  ) {
    errors.thickestMm = 'Enter a positive thickest-plate thickness.';
  }

  let otherMm = 0;
  if (!other.blank) {
    if (other.invalid || other.value === null || other.value < 0) {
      errors.otherPlatesMm = 'Enter a non-negative other-plates total.';
    } else {
      otherMm = other.value;
    }
  } else if (
    !clampIn.blank &&
    thickest.value !== null &&
    thickest.value > 0 &&
    clampIn.value !== null &&
    clampIn.value >= thickest.value
  ) {
    otherMm = clampIn.value - thickest.value;
    derived.otherPlatesMm = String(Math.round(otherMm * 1e5) / 1e5);
  }

  if (thickest.value !== null && thickest.value > 0 && !errors.otherPlatesMm) {
    derived.clampingMm = String(
      Math.round((thickest.value + otherMm) * 1e5) / 1e5,
    );
  }

  if (Object.keys(errors).length > 0 || thickest.value === null) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const result = calculateRivetSize({
      thickestMm: thickest.value,
      otherPlatesMm: otherMm,
      head: input.head,
      application: input.application,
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
