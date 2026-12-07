import { calculateSquareYards } from './calculation';
import type {
  LengthUnit,
  SquareYardsFieldErrors,
  SquareYardsInput,
  SquareYardsResult,
} from './types';
import { LENGTH_UNITS } from './types';

export interface SquareYardsValidation {
  isValid: boolean;
  errors: SquareYardsFieldErrors;
  result: SquareYardsResult | null;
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

function isLengthUnit(u: string): u is LengthUnit {
  return LENGTH_UNITS.some((x) => x.value === u);
}

export function validateSquareYardsInput(
  input: SquareYardsInput,
): SquareYardsValidation {
  const L = parseNum(input.length);
  const W = parseNum(input.width);
  const p = parseNum(input.pricePerYd2);

  if (L.blank || W.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SquareYardsFieldErrors = {};
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.length = 'Enter a positive length.';
  }
  if (W.invalid || W.value === null || !(W.value > 0)) {
    errors.width = 'Enter a positive width.';
  }
  if (!isLengthUnit(input.lengthUnit) || !isLengthUnit(input.widthUnit)) {
    errors.form = 'Choose valid length units.';
  }

  let pricePerYd2 = 0;
  if (!p.blank) {
    if (p.invalid || p.value === null || p.value < 0) {
      errors.pricePerYd2 = 'Enter a non-negative price.';
    } else pricePerYd2 = p.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSquareYards({
      length: L.value!,
      lengthUnit: input.lengthUnit,
      width: W.value!,
      widthUnit: input.widthUnit,
      pricePerYd2,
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
