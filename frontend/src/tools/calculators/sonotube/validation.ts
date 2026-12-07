import { calculateSonotube } from './calculation';
import type {
  SonotubeFieldErrors,
  SonotubeInput,
  SonotubeResult,
} from './types';

export interface SonotubeValidation {
  isValid: boolean;
  errors: SonotubeFieldErrors;
  result: SonotubeResult | null;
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

export function validateSonotubeInput(
  input: SonotubeInput,
): SonotubeValidation {
  const h = parseNum(input.heightM);
  if (h.blank && parseNum(input.diameterIn).blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SonotubeFieldErrors = {};
  const requirePos = (
    key: keyof SonotubeInput,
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

  const diameterIn = requirePos(
    'diameterIn',
    parseNum(input.diameterIn),
    'diameter',
  );
  const heightM = requirePos('heightM', h, 'height');
  const qtyParsed = parseNum(input.quantity);
  let quantity: number | null = null;
  if (
    qtyParsed.blank ||
    qtyParsed.invalid ||
    qtyParsed.value === null ||
    !(qtyParsed.value > 0) ||
    !Number.isInteger(qtyParsed.value)
  ) {
    errors.quantity = 'Enter a positive whole number of tubes.';
  } else {
    quantity = qtyParsed.value;
  }

  const wasteParsed = parseNum(input.wastePct);
  let wastePct = 0;
  if (wasteParsed.blank) {
    wastePct = 0;
  } else if (
    wasteParsed.invalid ||
    wasteParsed.value === null ||
    wasteParsed.value < 0
  ) {
    errors.wastePct = 'Enter a non-negative waste percent.';
  } else {
    wastePct = wasteParsed.value;
  }

  let densityKgM3 = 2400;
  let bagKg = 25;
  let pricePerBagPkr: number | null = null;
  if (input.mixMode === 'premixed') {
    densityKgM3 =
      requirePos('densityKgM3', parseNum(input.densityKgM3), 'density') ??
      2400;
    bagKg = requirePos('bagKg', parseNum(input.bagKg), 'bag size') ?? 25;
    const p = parseNum(input.pricePerBagPkr);
    if (!p.blank) {
      if (p.invalid || p.value === null || p.value < 0) {
        errors.pricePerBagPkr = 'Enter a non-negative bag price.';
      } else {
        pricePerBagPkr = p.value;
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSonotube({
      diameterM: (diameterIn! * 2.54) / 100,
      heightM: heightM!,
      quantity: quantity!,
      mixMode: input.mixMode,
      densityKgM3,
      bagKg,
      wastePct,
      pricePerBagPkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate Sonotube.',
      },
      result: null,
    };
  }
}
