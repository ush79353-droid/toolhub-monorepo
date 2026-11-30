/**
 * Shoe Size Conversion — input parsing and validation.
 */

import { convertShoeSize, isAdultSystem, isChildSystem } from './calculation';
import type {
  ShoeCategory,
  ShoeSizeFieldErrors,
  ShoeSizeInput,
  ShoeSizeResult,
  ShoeSizeSystem,
} from './types';
import { defaultSourceForCategory } from './types';

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function validateShoeSizeInputs(input: ShoeSizeInput): {
  errors: ShoeSizeFieldErrors;
  result: ShoeSizeResult | null;
} {
  const errors: ShoeSizeFieldErrors = {};

  if (input.category !== 'adult' && input.category !== 'child') {
    errors.form = 'Select Adult or Child.';
  }

  const system = input.sourceSystem;
  if (input.category === 'adult' && !isAdultSystem(system)) {
    errors.form = 'Choose an adult sizing system.';
  }
  if (input.category === 'child' && !isChildSystem(system)) {
    errors.form = 'Choose a children’s sizing system.';
  }

  const n = parseNumber(input.sourceValue);
  if (n == null) {
    errors.sourceValue = 'Enter a shoe size or foot length.';
  } else if (n < 0) {
    errors.sourceValue = 'Size cannot be negative.';
  } else if (n === 0 && !String(system).startsWith('foot')) {
    errors.sourceValue = 'Size must be greater than zero.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = convertShoeSize({
    category: input.category,
    sourceSystem: system,
    sourceValue: n!,
  });

  if (!result) {
    return {
      errors: {
        sourceValue:
          'This measurement is outside the currently supported shoe size chart.',
      },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function withCategory(
  input: ShoeSizeInput,
  category: ShoeCategory,
): ShoeSizeInput {
  if (category === input.category) return input;
  const sourceSystem = defaultSourceForCategory(category) as ShoeSizeSystem;
  return {
    category,
    sourceSystem,
    sourceValue: category === 'adult' ? '9' : '10',
  };
}
