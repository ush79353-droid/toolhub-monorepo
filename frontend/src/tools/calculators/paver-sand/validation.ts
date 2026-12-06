import { calculatePaverSand } from './calculation';
import type {
  PaverSandFieldErrors,
  PaverSandInput,
  PaverSandResult,
} from './types';

export interface PaverSandValidation {
  isValid: boolean;
  errors: PaverSandFieldErrors;
  result: PaverSandResult | null;
  derived: Partial<PaverSandInput>;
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

export function validatePaverSandInput(
  input: PaverSandInput,
): PaverSandValidation {
  const width = parseNum(input.widthCm);
  const length = parseNum(input.lengthCm);
  const areaIn = parseNum(input.areaM2);
  const depth = parseNum(input.depthCm);
  const density = parseNum(input.densityKgPerM3);

  if (
    width.blank &&
    length.blank &&
    areaIn.blank &&
    depth.blank
  ) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: PaverSandFieldErrors = {};
  const derived: Partial<PaverSandInput> = {};

  let areaM2: number | null = null;
  if (
    !width.blank &&
    !length.blank &&
    width.value !== null &&
    length.value !== null &&
    width.value > 0 &&
    length.value > 0
  ) {
    areaM2 = (width.value / 100) * (length.value / 100);
    derived.areaM2 = String(Math.round(areaM2 * 1e6) / 1e6);
  } else if (
    !areaIn.blank &&
    areaIn.value !== null &&
    areaIn.value > 0
  ) {
    areaM2 = areaIn.value;
  } else {
    if (width.blank || length.blank) {
      if (areaIn.blank) {
        errors.widthCm = 'Enter width & length, or area.';
      }
    }
  }

  if (
    depth.blank ||
    depth.invalid ||
    depth.value === null ||
    !(depth.value > 0)
  ) {
    errors.depthCm = 'Enter a positive depth.';
  }
  if (
    density.blank ||
    density.invalid ||
    density.value === null ||
    !(density.value > 0)
  ) {
    errors.densityKgPerM3 = 'Enter a positive density.';
  }

  const ppt = parseNum(input.pricePerTonne);
  const ppm = parseNum(input.pricePerM3);
  let pricePerTonne: number | null = null;
  let pricePerM3: number | null = null;

  if (!ppt.blank) {
    if (ppt.invalid || ppt.value === null || ppt.value < 0) {
      errors.pricePerTonne = 'Enter a non-negative price.';
    } else {
      pricePerTonne = ppt.value;
      if (areaM2 !== null && depth.value !== null && density.value !== null) {
        const vol = areaM2 * (depth.value / 100);
        const tonnes = (density.value * vol) / 1000;
        if (tonnes > 0) {
          derived.pricePerM3 = String(
            Math.round(((ppt.value * tonnes) / vol) * 100) / 100,
          );
        }
      }
    }
  } else if (!ppm.blank) {
    if (ppm.invalid || ppm.value === null || ppm.value < 0) {
      errors.pricePerM3 = 'Enter a non-negative price.';
    } else {
      pricePerM3 = ppm.value;
      if (areaM2 !== null && depth.value !== null && density.value !== null) {
        const vol = areaM2 * (depth.value / 100);
        const tonnes = (density.value * vol) / 1000;
        if (tonnes > 0) {
          derived.pricePerTonne = String(
            Math.round(((ppm.value * vol) / tonnes) * 100) / 100,
          );
        }
      }
    }
  }

  if (Object.keys(errors).length > 0 || areaM2 === null) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const result = calculatePaverSand({
      areaM2,
      depthCm: depth.value!,
      densityKgPerM3: density.value!,
      pricePerTonne,
      pricePerM3,
    });
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate sand.',
      },
      result: null,
      derived,
    };
  }
}
