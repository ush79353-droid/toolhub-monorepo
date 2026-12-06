import {
  albuminFromGPerDl,
  albuminToGPerDl,
  calculateSaag,
} from './calculation';
import type {
  AlbuminUnit,
  SaagFieldErrors,
  SaagInput,
  SaagResult,
} from './types';

export interface SaagValidation {
  isValid: boolean;
  errors: SaagFieldErrors;
  result: SaagResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function formatMeasure(value: number, digits = 3): string {
  return String(Number(value.toFixed(digits)));
}

export function convertAlbuminUnit(input: SaagInput, next: AlbuminUnit): SaagInput {
  if (input.unit === next) return input;
  const convert = (raw: string) => {
    const p = parseNumber(raw);
    if (p.value === null) return raw;
    return formatMeasure(
      albuminFromGPerDl(albuminToGPerDl(p.value, input.unit), next),
    );
  };
  return {
    ...input,
    unit: next,
    serumAlbumin: convert(input.serumAlbumin),
    asciticAlbumin: convert(input.asciticAlbumin),
  };
}

export function validateSaagInput(input: SaagInput): SaagValidation {
  const serum = parseNumber(input.serumAlbumin);
  const ascitic = parseNumber(input.asciticAlbumin);

  if (serum.blank && ascitic.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SaagFieldErrors = {};
  if (serum.blank || serum.invalid || serum.value === null || serum.value < 0) {
    errors.serumAlbumin = 'Enter a non-negative serum albumin.';
  }
  if (
    ascitic.blank ||
    ascitic.invalid ||
    ascitic.value === null ||
    ascitic.value < 0
  ) {
    errors.asciticAlbumin = 'Enter a non-negative ascitic fluid albumin.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateSaag(serum.value!, ascitic.value!, input.unit);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute SAAG.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}
