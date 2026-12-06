import {
  calculateBoardOnBoardFence,
  lengthToMeters,
  recommendedOverlap,
} from './calculation';
import type {
  BoardOnBoardFenceFieldErrors,
  BoardOnBoardFenceInput,
  BoardOnBoardFenceResult,
} from './types';

export interface BoardOnBoardFenceValidation {
  isValid: boolean;
  errors: BoardOnBoardFenceFieldErrors;
  result: BoardOnBoardFenceResult | null;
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

export function validateBoardOnBoardFenceInput(
  input: BoardOnBoardFenceInput,
): BoardOnBoardFenceValidation {
  const length = parseNumber(input.fenceLength);
  const spacing = parseNumber(input.postSpacing);
  const height = parseNumber(input.fenceHeight);
  const postLen = parseNumber(input.postLength);
  const rails = parseNumber(input.railsPerSection);
  const picketW = parseNumber(input.picketWidth);
  const overlap = parseNumber(input.picketOverlap);

  if (
    length.blank &&
    height.blank &&
    picketW.blank &&
    (overlap.blank || spacing.blank)
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BoardOnBoardFenceFieldErrors = {};
  if (length.blank || length.invalid || length.value === null || length.value <= 0) {
    errors.fenceLength = 'Enter a positive fence length.';
  }
  if (
    spacing.blank ||
    spacing.invalid ||
    spacing.value === null ||
    spacing.value <= 0
  ) {
    errors.postSpacing = 'Enter a positive post spacing.';
  }
  if (height.blank || height.invalid || height.value === null || height.value <= 0) {
    errors.fenceHeight = 'Enter a positive fence height.';
  }
  if (
    postLen.blank ||
    postLen.invalid ||
    postLen.value === null ||
    postLen.value <= 0
  ) {
    errors.postLength = 'Enter a positive post length (above + below grade).';
  }
  if (
    rails.blank ||
    rails.invalid ||
    rails.value === null ||
    rails.value < 0 ||
    !Number.isInteger(rails.value)
  ) {
    errors.railsPerSection = 'Enter a whole number of rails per section.';
  }
  if (
    picketW.blank ||
    picketW.invalid ||
    picketW.value === null ||
    picketW.value <= 0
  ) {
    errors.picketWidth = 'Enter a positive picket width.';
  }

  let overlapValue = overlap.value;
  if (overlap.blank && picketW.value != null && picketW.value > 0) {
    overlapValue = recommendedOverlap(picketW.value);
  } else if (
    overlap.invalid ||
    overlap.value === null ||
    overlap.value < 0
  ) {
    errors.picketOverlap = 'Enter a non-negative picket overlap (or leave blank for 24% rule).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBoardOnBoardFence({
      fenceLengthM: lengthToMeters(length.value!, input.fenceLengthUnit),
      postSpacingM: lengthToMeters(spacing.value!, input.postSpacingUnit),
      fenceHeightM: lengthToMeters(height.value!, input.heightUnit),
      postLengthM: lengthToMeters(postLen.value!, input.heightUnit),
      railsPerSection: rails.value!,
      picketWidthM: lengthToMeters(picketW.value!, input.picketUnit),
      picketOverlapM: lengthToMeters(overlapValue!, input.picketUnit),
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate fence.',
      },
      result: null,
    };
  }
}
