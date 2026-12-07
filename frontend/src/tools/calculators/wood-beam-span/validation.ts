import {
  calculateWoodBeamSpan,
  type WoodBeamSpanResult,
} from './calculation';
import type { WoodBeamSpanFieldErrors, WoodBeamSpanInput } from './types';

export interface WoodBeamSpanValidation {
  isValid: boolean;
  errors: WoodBeamSpanFieldErrors;
  result: WoodBeamSpanResult | null;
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

export function validateWoodBeamSpanInput(
  input: WoodBeamSpanInput,
): WoodBeamSpanValidation {
  const L = parseNum(input.spanM);
  const w = parseNum(input.loadNpm);
  const div = parseNum(input.deflectionDivisor);

  if (L.blank || w.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: WoodBeamSpanFieldErrors = {};
  if (L.invalid || !(L.value! > 0)) errors.spanM = 'Enter a positive span.';
  if (w.invalid || !(w.value! > 0)) errors.loadNpm = 'Enter a positive load.';
  let deflectionDivisor = 360;
  if (!div.blank) {
    if (div.invalid || !(div.value! > 0)) {
      errors.deflectionDivisor = 'Enter a positive divisor.';
    } else deflectionDivisor = div.value!;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateWoodBeamSpan({
      species: input.species,
      grade: input.grade,
      size: input.size,
      spanM: L.value!,
      loadNpm: w.value!,
      deflectionDivisor,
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
