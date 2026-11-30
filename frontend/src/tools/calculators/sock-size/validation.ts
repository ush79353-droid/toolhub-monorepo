/**
 * Sock Size Calculator — input parsing and validation.
 */

import { calculateSockSize } from './calculation';
import type {
  AdultGender,
  SockCategory,
  SockShoeSystem,
  SockSizeFieldErrors,
  SockSizeInput,
  SockSizeResult,
} from './types';

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

const SYSTEMS: readonly SockShoeSystem[] = [
  'us',
  'uk',
  'eu',
  'foot-mm',
  'foot-cm',
  'foot-in',
];

export function validateSockSizeInputs(input: SockSizeInput): {
  errors: SockSizeFieldErrors;
  result: SockSizeResult | null;
} {
  const errors: SockSizeFieldErrors = {};

  if (input.category !== 'adult' && input.category !== 'child') {
    errors.form = 'Select Adult or Child.';
  }
  if (
    input.category === 'adult' &&
    input.adultGender !== 'woman' &&
    input.adultGender !== 'man'
  ) {
    errors.form = 'Select Woman or Man.';
  }
  if (!SYSTEMS.includes(input.sourceSystem)) {
    errors.form = 'Unsupported sizing system.';
  }

  const n = parseNumber(input.sourceValue);
  if (n == null) {
    errors.sourceValue = 'Enter a shoe size or foot length.';
  } else if (n < 0) {
    errors.sourceValue = 'Size cannot be negative.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateSockSize({
    category: input.category,
    adultGender: input.adultGender,
    sourceSystem: input.sourceSystem,
    sourceValue: n!,
  });

  if (!result) {
    return {
      errors: {
        sourceValue:
          'This measurement is outside the currently supported sock size chart.',
      },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function withCategory(
  input: SockSizeInput,
  category: SockCategory,
): SockSizeInput {
  if (category === input.category) return input;
  return {
    ...input,
    category,
    sourceSystem: 'us',
    sourceValue: category === 'adult' ? '8' : '10',
  };
}

export function withGender(
  input: SockSizeInput,
  adultGender: AdultGender,
): SockSizeInput {
  if (input.adultGender === adultGender) return input;
  return {
    ...input,
    adultGender,
    sourceSystem: 'us',
    sourceValue: adultGender === 'woman' ? '8' : '10',
  };
}
