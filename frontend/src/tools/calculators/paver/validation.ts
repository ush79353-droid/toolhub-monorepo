import {
  calculatePaver,
  paversPerSquareMeterFromMm,
} from './calculation';
import type { PaverFieldErrors, PaverInput, PaverResult } from './types';

export interface PaverValidation {
  isValid: boolean;
  errors: PaverFieldErrors;
  result: PaverResult | null;
  derived: Partial<PaverInput>;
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

export function validatePaverInput(input: PaverInput): PaverValidation {
  const width = parseNum(input.widthM);
  const length = parseNum(input.lengthM);
  if (width.blank && length.blank) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: PaverFieldErrors = {};
  const derived: Partial<PaverInput> = {};

  if (
    width.blank ||
    width.invalid ||
    width.value === null ||
    !(width.value > 0)
  ) {
    errors.widthM = 'Enter a positive width.';
  }
  if (
    length.blank ||
    length.invalid ||
    length.value === null ||
    !(length.value > 0)
  ) {
    errors.lengthM = 'Enter a positive length.';
  }

  let count = 1;
  if (input.mode === 'several') {
    const c = parseNum(input.rectangleCount);
    if (
      c.blank ||
      c.invalid ||
      c.value === null ||
      !(c.value >= 1) ||
      !Number.isInteger(c.value)
    ) {
      errors.rectangleCount = 'Enter a positive whole number of rectangles.';
    } else {
      count = c.value;
    }
  }

  let paversPerM2: number | null = null;
  if (input.showBrickSize) {
    const pw = parseNum(input.paverWidthMm);
    const pl = parseNum(input.paverLengthMm);
    if (
      pw.blank ||
      pw.invalid ||
      pw.value === null ||
      !(pw.value > 0) ||
      pl.blank ||
      pl.invalid ||
      pl.value === null ||
      !(pl.value > 0)
    ) {
      errors.paverWidthMm = 'Enter positive paver dimensions.';
    } else {
      paversPerM2 = paversPerSquareMeterFromMm(pw.value, pl.value);
      derived.paversPerM2 = String(Math.round(paversPerM2 * 10000) / 10000);
    }
  } else {
    const ppm = parseNum(input.paversPerM2);
    if (
      ppm.blank ||
      ppm.invalid ||
      ppm.value === null ||
      !(ppm.value > 0)
    ) {
      errors.paversPerM2 = 'Enter positive pavers per m².';
    } else {
      paversPerM2 = ppm.value;
    }
  }

  let pricePerPaver: number | null = null;
  let installPricePerM2: number | null = null;
  if (input.showCosts) {
    const pp = parseNum(input.pricePerPaver);
    const ip = parseNum(input.installPricePerM2);
    if (!pp.blank) {
      if (pp.invalid || pp.value === null || pp.value < 0) {
        errors.pricePerPaver = 'Enter a non-negative price.';
      } else pricePerPaver = pp.value;
    }
    if (!ip.blank) {
      if (ip.invalid || ip.value === null || ip.value < 0) {
        errors.installPricePerM2 = 'Enter a non-negative price.';
      } else installPricePerM2 = ip.value;
    }
  }

  if (Object.keys(errors).length > 0 || paversPerM2 === null) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const result = calculatePaver({
      widthM: width.value!,
      lengthM: length.value!,
      count,
      paversPerM2,
      pricePerPaver,
      installPricePerM2,
    });
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate pavers.',
      },
      result: null,
      derived,
    };
  }
}
