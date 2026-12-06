import { calculateBrick, lengthToMeters } from './calculation';
import type { BrickFieldErrors, BrickInput, BrickResult } from './types';

export interface BrickValidation {
  isValid: boolean;
  errors: BrickFieldErrors;
  result: BrickResult | null;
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

export function validateBrickInput(input: BrickInput): BrickValidation {
  const wallL = parseNumber(input.wallLength);
  const wallH = parseNumber(input.wallHeight);
  const brickL = parseNumber(input.brickLength);
  const brickH = parseNumber(input.brickHeight);
  const brickW = parseNumber(input.brickWidth);
  const mortar = parseNumber(input.mortarJoint);
  const waste = parseNumber(input.wastePercent);
  const price = parseNumber(input.pricePerBrick);

  if (
    wallL.blank &&
    wallH.blank &&
    brickL.blank &&
    brickH.blank &&
    brickW.blank &&
    mortar.blank &&
    waste.blank &&
    price.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BrickFieldErrors = {};

  if (wallL.blank || wallL.invalid || wallL.value === null || wallL.value <= 0) {
    errors.wallLength = 'Enter a positive wall length.';
  }
  if (wallH.blank || wallH.invalid || wallH.value === null || wallH.value <= 0) {
    errors.wallHeight = 'Enter a positive wall height.';
  }
  if (
    brickL.blank ||
    brickL.invalid ||
    brickL.value === null ||
    brickL.value <= 0
  ) {
    errors.brickLength = 'Enter a positive brick length.';
  }
  if (
    brickH.blank ||
    brickH.invalid ||
    brickH.value === null ||
    brickH.value <= 0
  ) {
    errors.brickHeight = 'Enter a positive brick height.';
  }
  if (
    brickW.blank ||
    brickW.invalid ||
    brickW.value === null ||
    brickW.value <= 0
  ) {
    errors.brickWidth = 'Enter a positive brick width.';
  }
  if (
    mortar.blank ||
    mortar.invalid ||
    mortar.value === null ||
    mortar.value < 0
  ) {
    errors.mortarJoint = 'Enter a non-negative mortar joint.';
  }
  if (
    waste.blank ||
    waste.invalid ||
    waste.value === null ||
    waste.value < 0 ||
    waste.value > 100
  ) {
    errors.wastePercent = 'Enter waste between 0 and 100%.';
  }
  if (price.invalid || (price.value !== null && price.value < 0)) {
    errors.pricePerBrick = 'Enter a non-negative price, or leave blank.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBrick({
      wallType: input.wallType,
      wallLengthM: lengthToMeters(wallL.value!, input.wallUnit),
      wallHeightM: lengthToMeters(wallH.value!, input.wallUnit),
      brickLengthM: lengthToMeters(brickL.value!, input.brickUnit),
      brickHeightM: lengthToMeters(brickH.value!, input.brickUnit),
      brickWidthM: lengthToMeters(brickW.value!, input.brickUnit),
      mortarJointM: lengthToMeters(mortar.value!, input.mortarUnit),
      wastePercent: waste.value!,
      pricePerBrick: price.blank ? null : price.value,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate bricks.',
      },
      result: null,
    };
  }
}
