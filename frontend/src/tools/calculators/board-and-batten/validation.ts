import { calculateBoardAndBatten, lengthToMeters } from './calculation';
import type {
  BoardAndBattenFieldErrors,
  BoardAndBattenInput,
  BoardAndBattenResult,
} from './types';

export interface BoardAndBattenValidation {
  isValid: boolean;
  errors: BoardAndBattenFieldErrors;
  result: BoardAndBattenResult | null;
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

export function validateBoardAndBattenInput(
  input: BoardAndBattenInput,
): BoardAndBattenValidation {
  const width = parseNumber(input.wallWidth);
  const height = parseNumber(input.wallHeight);
  const boardW = parseNumber(input.boardWidth);
  const spacing = parseNumber(input.boardSpacing);
  const doors = parseNumber(input.doors);
  const windows = parseNumber(input.windows);
  const doorW = parseNumber(input.doorWidth);
  const doorH = parseNumber(input.doorHeight);
  const winW = parseNumber(input.windowWidth);
  const winH = parseNumber(input.windowHeight);
  const furringOc = parseNumber(input.furringOc);
  const trims = parseNumber(input.trimCount);

  if (width.blank && height.blank && boardW.blank && spacing.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BoardAndBattenFieldErrors = {};
  if (width.blank || width.invalid || width.value === null || width.value <= 0) {
    errors.wallWidth = 'Enter a positive wall width.';
  }
  if (
    height.blank ||
    height.invalid ||
    height.value === null ||
    height.value <= 0
  ) {
    errors.wallHeight = 'Enter a positive wall height.';
  }
  if (
    boardW.blank ||
    boardW.invalid ||
    boardW.value === null ||
    boardW.value <= 0
  ) {
    errors.boardWidth = 'Enter a positive board width.';
  }
  if (
    spacing.blank ||
    spacing.invalid ||
    spacing.value === null ||
    spacing.value < 0
  ) {
    errors.boardSpacing = 'Enter a non-negative board spacing.';
  }
  if (
    furringOc.blank ||
    furringOc.invalid ||
    furringOc.value === null ||
    furringOc.value <= 0
  ) {
    errors.furringOc = 'Enter a positive furring on-center spacing.';
  }
  if (
    trims.blank ||
    trims.invalid ||
    trims.value === null ||
    trims.value < 0 ||
    !Number.isInteger(trims.value)
  ) {
    errors.trimCount = 'Enter a whole number of trims (0 or more).';
  }

  let doorCount = 0;
  let windowCount = 0;
  let doorWidthM = 0;
  let doorHeightM = 0;
  let windowWidthM = 0;
  let windowHeightM = 0;

  if (input.includeOpenings) {
    if (
      doors.blank ||
      doors.invalid ||
      doors.value === null ||
      doors.value < 0 ||
      !Number.isInteger(doors.value)
    ) {
      errors.doors = 'Enter a whole number of doors.';
    } else {
      doorCount = doors.value;
    }
    if (
      windows.blank ||
      windows.invalid ||
      windows.value === null ||
      windows.value < 0 ||
      !Number.isInteger(windows.value)
    ) {
      errors.windows = 'Enter a whole number of windows.';
    } else {
      windowCount = windows.value;
    }
    if (doorCount > 0) {
      if (
        doorW.blank ||
        doorW.invalid ||
        doorW.value === null ||
        doorW.value <= 0
      ) {
        errors.doorWidth = 'Enter a positive door width.';
      } else {
        doorWidthM = lengthToMeters(doorW.value, input.openingUnit);
      }
      if (
        doorH.blank ||
        doorH.invalid ||
        doorH.value === null ||
        doorH.value <= 0
      ) {
        errors.doorHeight = 'Enter a positive door height.';
      } else {
        doorHeightM = lengthToMeters(doorH.value, input.openingUnit);
      }
    }
    if (windowCount > 0) {
      if (
        winW.blank ||
        winW.invalid ||
        winW.value === null ||
        winW.value <= 0
      ) {
        errors.windowWidth = 'Enter a positive window width.';
      } else {
        windowWidthM = lengthToMeters(winW.value, input.openingUnit);
      }
      if (
        winH.blank ||
        winH.invalid ||
        winH.value === null ||
        winH.value <= 0
      ) {
        errors.windowHeight = 'Enter a positive window height.';
      } else {
        windowHeightM = lengthToMeters(winH.value, input.openingUnit);
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBoardAndBatten({
      wallWidthM: lengthToMeters(width.value!, input.wallUnit),
      wallHeightM: lengthToMeters(height.value!, input.wallUnit),
      boardWidthM: lengthToMeters(boardW.value!, input.boardUnit),
      spacingM: lengthToMeters(spacing.value!, input.boardUnit),
      doorCount,
      doorWidthM,
      doorHeightM,
      windowCount,
      windowWidthM,
      windowHeightM,
      furringOcM: lengthToMeters(furringOc.value!, input.furringOcUnit),
      trimCount: trims.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate board and batten materials.',
      },
      result: null,
    };
  }
}
