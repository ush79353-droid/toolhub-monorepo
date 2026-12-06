import { calculateEpoxy } from './calculation';
import type { EpoxyFieldErrors, EpoxyInput, EpoxyResult } from './types';

export interface EpoxyValidation {
  isValid: boolean;
  errors: EpoxyFieldErrors;
  result: EpoxyResult | null;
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

export function validateEpoxyInput(input: EpoxyInput): EpoxyValidation {
  const t = parseNum(input.thicknessMm);
  const L = parseNum(input.lengthCm);
  const W = parseNum(input.widthCm);
  const D = parseNum(input.diameterCm);

  const empty =
    t.blank &&
    (input.shape === 'rectangular' ? L.blank && W.blank : D.blank);
  if (empty) return { isValid: false, errors: {}, result: null };

  const errors: EpoxyFieldErrors = {};
  const requirePos = (
    key: keyof EpoxyInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
    if (
      parsed.blank ||
      parsed.invalid ||
      parsed.value === null ||
      !(parsed.value > 0)
    ) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const thickness = requirePos('thicknessMm', t, 'thickness');
  let length: number | null = null;
  let width: number | null = null;
  let diameter: number | null = null;
  if (input.shape === 'rectangular') {
    length = requirePos('lengthCm', L, 'length');
    width = requirePos('widthCm', W, 'width');
  } else {
    diameter = requirePos('diameterCm', D, 'diameter');
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateEpoxy({
      shape: input.shape,
      thicknessMm: thickness!,
      lengthCm: length,
      widthCm: width,
      diameterCm: diameter,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate epoxy.',
      },
      result: null,
    };
  }
}
