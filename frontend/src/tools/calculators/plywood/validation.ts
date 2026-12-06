import { calculatePlywood } from './calculation';
import type {
  PlywoodFieldErrors,
  PlywoodInput,
  PlywoodResult,
} from './types';

export interface PlywoodValidation {
  isValid: boolean;
  errors: PlywoodFieldErrors;
  result: PlywoodResult | null;
  derived: Partial<PlywoodInput>;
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

export function validatePlywoodInput(input: PlywoodInput): PlywoodValidation {
  const length = parseNum(input.lengthM);
  const width = parseNum(input.widthM);
  const areaIn = parseNum(input.areaM2);
  const sheetL = parseNum(input.sheetLengthCm);
  const sheetW = parseNum(input.sheetWidthCm);
  const waste = parseNum(input.wastePercent);
  const price = parseNum(input.pricePerM2);

  if (
    length.blank &&
    width.blank &&
    areaIn.blank &&
    sheetL.blank &&
    sheetW.blank
  ) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: PlywoodFieldErrors = {};
  const derived: Partial<PlywoodInput> = {};

  let areaM2: number | null = null;
  if (
    !length.blank &&
    !width.blank &&
    length.value !== null &&
    width.value !== null &&
    length.value > 0 &&
    width.value > 0
  ) {
    areaM2 = length.value * width.value;
    derived.areaM2 = String(Math.round(areaM2 * 1e6) / 1e6);
  } else if (!areaIn.blank && areaIn.value !== null && areaIn.value > 0) {
    areaM2 = areaIn.value;
  } else if (areaIn.blank) {
    errors.lengthM = 'Enter length & width, or total area.';
  } else {
    errors.areaM2 = 'Enter a positive area.';
  }

  if (
    sheetL.blank ||
    sheetL.invalid ||
    sheetL.value === null ||
    !(sheetL.value > 0)
  ) {
    errors.sheetLengthCm = 'Enter a positive sheet length.';
  }
  if (
    sheetW.blank ||
    sheetW.invalid ||
    sheetW.value === null ||
    !(sheetW.value > 0)
  ) {
    errors.sheetWidthCm = 'Enter a positive sheet width.';
  }

  let wastePercent = 10;
  if (!waste.blank) {
    if (waste.invalid || waste.value === null || waste.value < 0) {
      errors.wastePercent = 'Waste must be zero or positive.';
    } else {
      wastePercent = waste.value;
    }
  }

  let pricePerM2: number | null = null;
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.pricePerM2 = 'Enter a non-negative price.';
    } else {
      pricePerM2 = price.value;
    }
  }

  if (Object.keys(errors).length > 0 || areaM2 === null) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const result = calculatePlywood({
      areaM2,
      sheetLengthCm: sheetL.value!,
      sheetWidthCm: sheetW.value!,
      wastePercent,
      pricePerM2,
    });
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
      derived,
    };
  }
}
