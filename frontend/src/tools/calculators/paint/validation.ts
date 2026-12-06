import { calculatePaint } from './calculation';
import type { PaintFieldErrors, PaintInput, PaintResult } from './types';

export interface PaintValidation {
  isValid: boolean;
  errors: PaintFieldErrors;
  result: PaintResult | null;
  derived: Partial<PaintInput>;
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

function fmt(n: number, d = 4): string {
  return String(Math.round(n * 10 ** d) / 10 ** d);
}

export function validatePaintInput(input: PaintInput): PaintValidation {
  const length = parseNum(input.lengthM);
  const width = parseNum(input.widthM);
  const height = parseNum(input.ceilingHeightM);

  if (length.blank && width.blank && height.blank) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: PaintFieldErrors = {};
  const derived: Partial<PaintInput> = {};

  const requirePos = (
    key: keyof PaintInput,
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

  const requireNonNegInt = (
    key: keyof PaintInput,
    parsed: ReturnType<typeof parseNum>,
  ) => {
    if (
      parsed.blank ||
      parsed.invalid ||
      parsed.value === null ||
      parsed.value < 0 ||
      !Number.isInteger(parsed.value)
    ) {
      errors[key] = 'Enter a non-negative whole number.';
      return null;
    }
    return parsed.value;
  };

  const L = requirePos('lengthM', length, 'length');
  const W = requirePos('widthM', width, 'width');
  const H = requirePos('ceilingHeightM', height, 'ceiling height');

  if (L !== null && W !== null) {
    derived.floorAreaM2 = fmt(L * W);
    if (H !== null) derived.volumeM3 = fmt(L * W * H);
  }

  const doorH = requirePos('doorHeightCm', parseNum(input.doorHeightCm), 'door height');
  const doorW = requirePos('doorWidthCm', parseNum(input.doorWidthCm), 'door width');
  const doorN = requireNonNegInt('doorCount', parseNum(input.doorCount));
  const winH = requirePos(
    'windowHeightCm',
    parseNum(input.windowHeightCm),
    'window height',
  );
  const winW = requirePos(
    'windowWidthCm',
    parseNum(input.windowWidthCm),
    'window width',
  );
  const winN = requireNonNegInt('windowCount', parseNum(input.windowCount));
  const coats = requirePos('coats', parseNum(input.coats), 'coats');
  const eff = requirePos(
    'efficiencyM2PerL',
    parseNum(input.efficiencyM2PerL),
    'efficiency',
  );

  const price = parseNum(input.pricePerL);
  let pricePerL: number | null = null;
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.pricePerL = 'Enter a non-negative price.';
    } else {
      pricePerL = price.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const result = calculatePaint({
      lengthM: L!,
      widthM: W!,
      ceilingHeightM: H!,
      doorHeightCm: doorH!,
      doorWidthCm: doorW!,
      doorCount: doorN!,
      windowHeightCm: winH!,
      windowWidthCm: winW!,
      windowCount: winN!,
      coats: coats!,
      efficiencyM2PerL: eff!,
      pricePerL,
    });
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate paint.',
      },
      result: null,
      derived,
    };
  }
}
