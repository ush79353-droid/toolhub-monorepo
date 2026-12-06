import {
  areaToFt2,
  calculateDeckStain,
  coverageToFt2PerGal,
  DEFAULT_TREAD_DEPTH_FT,
  lengthToFeet,
} from './calculation';
import type {
  DeckStainFieldErrors,
  DeckStainInput,
  DeckStainResult,
} from './types';

export interface DeckStainValidation {
  isValid: boolean;
  errors: DeckStainFieldErrors;
  result: DeckStainResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateDeckStainInput(
  input: DeckStainInput,
): DeckStainValidation {
  const floorL = parseNumber(input.floorLength);
  const floorW = parseNumber(input.floorWidth);
  const railL = parseNumber(input.railingLength);
  const railH = parseNumber(input.railingHeight);
  const customRail = parseNumber(input.customRailingArea);
  const steps = parseNumber(input.stepCount);
  const stepW = parseNumber(input.stepWidth);
  const coats = parseNumber(input.coats);
  const coverage = parseNumber(input.coverage);

  if (
    floorL.blank &&
    floorW.blank &&
    coats.blank &&
    coverage.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DeckStainFieldErrors = {};
  if (floorL.blank || floorL.invalid || floorL.value === null || floorL.value <= 0) {
    errors.floorLength = 'Enter a positive floor length.';
  }
  if (floorW.blank || floorW.invalid || floorW.value === null || floorW.value <= 0) {
    errors.floorWidth = 'Enter a positive floor width.';
  }

  let railingAreaFt2 = 0;
  if (input.railingMode === 'with') {
    if (railL.blank || railL.invalid || railL.value === null || railL.value <= 0) {
      errors.railingLength = 'Enter a positive railing length.';
    }
    if (railH.blank || railH.invalid || railH.value === null || railH.value <= 0) {
      errors.railingHeight = 'Enter a positive railing height.';
    }
    if (!errors.railingLength && !errors.railingHeight) {
      railingAreaFt2 =
        lengthToFeet(railL.value!, input.railingUnit) *
        lengthToFeet(railH.value!, input.railingUnit);
    }
  } else if (input.railingMode === 'custom') {
    if (
      customRail.blank ||
      customRail.invalid ||
      customRail.value === null ||
      customRail.value < 0
    ) {
      errors.customRailingArea = 'Enter a non-negative railing area.';
    } else {
      railingAreaFt2 = areaToFt2(customRail.value, input.customRailingUnit);
    }
  }

  let stepsAreaFt2 = 0;
  if (input.stepsMode === 'with') {
    if (
      steps.blank ||
      steps.invalid ||
      steps.value === null ||
      steps.value <= 0 ||
      !Number.isInteger(steps.value)
    ) {
      errors.stepCount = 'Enter a positive whole number of steps.';
    }
    if (stepW.blank || stepW.invalid || stepW.value === null || stepW.value <= 0) {
      errors.stepWidth = 'Enter a positive step width.';
    }
    if (!errors.stepCount && !errors.stepWidth) {
      stepsAreaFt2 =
        steps.value! *
        lengthToFeet(stepW.value!, input.stepUnit) *
        DEFAULT_TREAD_DEPTH_FT;
    }
  }

  if (coats.blank || coats.invalid || coats.value === null || coats.value <= 0) {
    errors.coats = 'Enter a positive number of coats.';
  }
  if (
    coverage.blank ||
    coverage.invalid ||
    coverage.value === null ||
    coverage.value <= 0
  ) {
    errors.coverage = 'Enter a positive coverage factor.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDeckStain({
      floorLengthFt: lengthToFeet(floorL.value!, input.floorUnit),
      floorWidthFt: lengthToFeet(floorW.value!, input.floorUnit),
      railingAreaFt2,
      stepsAreaFt2,
      coats: coats.value!,
      coverageFt2PerGal: coverageToFt2PerGal(
        coverage.value!,
        input.coverageUnit,
      ),
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate stain.',
      },
      result: null,
    };
  }
}
