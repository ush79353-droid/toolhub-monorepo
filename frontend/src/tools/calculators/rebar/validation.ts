import { calculateRebar } from './calculation';
import type { RebarFieldErrors, RebarInput, RebarResult } from './types';

export interface RebarValidation {
  isValid: boolean;
  errors: RebarFieldErrors;
  result: RebarResult | null;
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

export function validateRebarInput(input: RebarInput): RebarValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  if (L.blank && W.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RebarFieldErrors = {};
  const requirePos = (
    key: keyof RebarInput,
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

  const lengthM = requirePos('lengthM', L, 'slab length');
  const widthM = requirePos('widthM', W, 'slab width');
  const spacingCm = requirePos(
    'spacingCm',
    parseNum(input.spacingCm),
    'rebar spacing',
  );

  const edgeParsed = parseNum(input.edgeCm);
  let edgeCm: number | null = null;
  if (
    edgeParsed.blank ||
    edgeParsed.invalid ||
    edgeParsed.value === null ||
    edgeParsed.value < 0
  ) {
    errors.edgeCm = 'Enter a non-negative edge grid spacing.';
  } else {
    edgeCm = edgeParsed.value;
  }

  const stockLengthM = requirePos(
    'stockLengthM',
    parseNum(input.stockLengthM),
    'stock bar length',
  );

  const priceParsed = parseNum(input.pricePerMPkr);
  let pricePerMPkr: number | null = null;
  if (
    priceParsed.blank ||
    priceParsed.invalid ||
    priceParsed.value === null ||
    priceParsed.value < 0
  ) {
    errors.pricePerMPkr = 'Enter a non-negative rebar price.';
  } else {
    pricePerMPkr = priceParsed.value;
  }

  const eachParsed = parseNum(input.priceEachPkr);
  let priceEachPkr: number | null = null;
  if (eachParsed.blank) {
    priceEachPkr = null;
  } else if (
    eachParsed.invalid ||
    eachParsed.value === null ||
    eachParsed.value < 0
  ) {
    errors.priceEachPkr = 'Enter a non-negative single-bar price.';
  } else {
    priceEachPkr = eachParsed.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRebar({
      lengthM: lengthM!,
      widthM: widthM!,
      spacingM: spacingCm! / 100,
      edgeM: edgeCm! / 100,
      pricePerMPkr: pricePerMPkr!,
      stockLengthM: stockLengthM!,
      priceEachPkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate rebar.',
      },
      result: null,
    };
  }
}
