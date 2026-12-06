import { calculateArch } from './calculation';
import type { ArchFieldErrors, ArchInput, ArchResult } from './types';

export interface ArchValidation {
  isValid: boolean;
  errors: ArchFieldErrors;
  result: ArchResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateArchInput(input: ArchInput): ArchValidation {
  const base = parseNumber(input.base);
  const rise = parseNumber(input.rise);

  if (base.blank && rise.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ArchFieldErrors = {};
  if (base.blank || base.invalid || base.value === null || base.value <= 0) {
    errors.base = 'Enter a positive arch base (chord) length.';
  }
  if (rise.blank || rise.invalid || rise.value === null || rise.value <= 0) {
    errors.rise = 'Enter a positive rise.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateArch(base.value!, rise.value!, input.lengthUnit);
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Impossible arch geometry.',
      },
      result: null,
    };
  }
}
