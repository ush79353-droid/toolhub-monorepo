import { calculateSiding } from './calculation';
import type {
  SidingFieldErrors,
  SidingInput,
  SidingResult,
} from './types';

export interface SidingValidation {
  isValid: boolean;
  errors: SidingFieldErrors;
  result: SidingResult | null;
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

export function validateSidingInput(input: SidingInput): SidingValidation {
  const height = parseNum(input.heightM);
  const width = parseNum(input.widthM);
  if (height.blank && width.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SidingFieldErrors = {};
  if (
    height.blank ||
    height.invalid ||
    height.value === null ||
    !(height.value > 0)
  ) {
    errors.heightM = 'Enter a positive height.';
  }
  if (
    width.blank ||
    width.invalid ||
    width.value === null ||
    !(width.value > 0)
  ) {
    errors.widthM = 'Enter a positive width.';
  }

  const doorCount = parseNum(input.doorCount);
  const doorH = parseNum(input.doorHeightCm);
  const doorW = parseNum(input.doorWidthCm);
  const windowCount = parseNum(input.windowCount);
  const winH = parseNum(input.windowHeightCm);
  const winW = parseNum(input.windowWidthCm);
  const waste = parseNum(input.wastePercent);
  const price = parseNum(input.unitPricePerM2);

  let doors = 0;
  if (!doorCount.blank) {
    if (
      doorCount.invalid ||
      doorCount.value === null ||
      doorCount.value < 0 ||
      !Number.isInteger(doorCount.value)
    ) {
      errors.doorCount = 'Enter a non-negative whole number.';
    } else {
      doors = doorCount.value;
    }
  }
  let windows = 0;
  if (!windowCount.blank) {
    if (
      windowCount.invalid ||
      windowCount.value === null ||
      windowCount.value < 0 ||
      !Number.isInteger(windowCount.value)
    ) {
      errors.windowCount = 'Enter a non-negative whole number.';
    } else {
      windows = windowCount.value;
    }
  }

  const doorHm =
    doorH.value !== null && !doorH.invalid && doorH.value > 0
      ? doorH.value / 100
      : 2;
  const doorWm =
    doorW.value !== null && !doorW.invalid && doorW.value > 0
      ? doorW.value / 100
      : 0.9;
  const winHm =
    winH.value !== null && !winH.invalid && winH.value > 0
      ? winH.value / 100
      : 1.2;
  const winWm =
    winW.value !== null && !winW.invalid && winW.value > 0
      ? winW.value / 100
      : 0.9;

  if (doors > 0 && (!(doorHm > 0) || !(doorWm > 0))) {
    errors.doorHeightCm = 'Enter positive door size.';
  }
  if (windows > 0 && (!(winHm > 0) || !(winWm > 0))) {
    errors.windowHeightCm = 'Enter positive window size.';
  }

  let wastePercent = 5;
  if (!waste.blank) {
    if (waste.invalid || waste.value === null || waste.value < 0) {
      errors.wastePercent = 'Waste must be zero or positive.';
    } else {
      wastePercent = waste.value;
    }
  }

  let unitPrice: number | null = null;
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.unitPricePerM2 = 'Enter a non-negative price.';
    } else {
      unitPrice = price.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSiding({
      surface: input.surface,
      heightM: height.value!,
      widthM: width.value!,
      doorCount: doors,
      doorHeightM: doorHm,
      doorWidthM: doorWm,
      windowCount: windows,
      windowHeightM: winHm,
      windowWidthM: winWm,
      wastePercent,
      unitPricePerM2: unitPrice,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
