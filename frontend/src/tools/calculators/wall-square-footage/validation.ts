import { calculateWallSquareFootage } from './calculation';
import {
  DEFAULT_DOOR_AREA_M2,
  DEFAULT_WINDOW_AREA_M2,
  type WallSquareFootageFieldErrors,
  type WallSquareFootageInput,
  type WallSquareFootageResult,
} from './types';

export interface WallSquareFootageValidation {
  isValid: boolean;
  errors: WallSquareFootageFieldErrors;
  result: WallSquareFootageResult | null;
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

function requirePos(
  errors: WallSquareFootageFieldErrors,
  key: keyof WallSquareFootageInput,
  raw: string,
  label: string,
): number | null {
  const parsed = parseNum(raw);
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
}

function requireNonNegInt(
  errors: WallSquareFootageFieldErrors,
  key: keyof WallSquareFootageInput,
  raw: string,
  label: string,
): number | null {
  const parsed = parseNum(raw);
  if (
    parsed.blank ||
    parsed.invalid ||
    parsed.value === null ||
    parsed.value < 0 ||
    !Number.isInteger(parsed.value)
  ) {
    errors[key] = `Enter a whole non-negative ${label}.`;
    return null;
  }
  return parsed.value;
}

export function validateWallSquareFootageInput(
  input: WallSquareFootageInput,
): WallSquareFootageValidation {
  const blank =
    (input.shape === 'rectangle' &&
      input.wall1M.trim() === '' &&
      input.wall2M.trim() === '') ||
    (input.shape === 'square' && input.wall1M.trim() === '') ||
    (input.shape === 'other' && input.totalLengthM.trim() === '');
  if (blank && input.ceilingHeightM.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: WallSquareFootageFieldErrors = {};
  let wall1M: number | undefined;
  let wall2M: number | undefined;
  let totalLengthM: number | undefined;

  if (input.shape === 'rectangle') {
    wall1M = requirePos(errors, 'wall1M', input.wall1M, 'wall #1 length') ?? undefined;
    wall2M = requirePos(errors, 'wall2M', input.wall2M, 'wall #2 length') ?? undefined;
  } else if (input.shape === 'square') {
    wall1M = requirePos(errors, 'wall1M', input.wall1M, 'wall length') ?? undefined;
  } else {
    totalLengthM =
      requirePos(errors, 'totalLengthM', input.totalLengthM, 'total wall length') ??
      undefined;
  }

  const ceilingHeightM = requirePos(
    errors,
    'ceilingHeightM',
    input.ceilingHeightM,
    'ceiling height',
  );
  const doorCount = requireNonNegInt(
    errors,
    'doorCount',
    input.doorCount,
    'door count',
  );
  const windowCount = requireNonNegInt(
    errors,
    'windowCount',
    input.windowCount,
    'window count',
  );

  let doorAreaM2 = DEFAULT_DOOR_AREA_M2;
  let windowAreaM2 = DEFAULT_WINDOW_AREA_M2;
  if (input.setOpeningDims) {
    doorAreaM2 =
      requirePos(errors, 'doorAreaM2', input.doorAreaM2, 'door area') ??
      doorAreaM2;
    windowAreaM2 =
      requirePos(errors, 'windowAreaM2', input.windowAreaM2, 'window area') ??
      windowAreaM2;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateWallSquareFootage({
      shape: input.shape,
      wall1M,
      wall2M,
      totalLengthM,
      ceilingHeightM: ceilingHeightM!,
      doorCount: doorCount!,
      windowCount: windowCount!,
      doorAreaM2,
      windowAreaM2,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate wall square footage.',
      },
      result: null,
    };
  }
}
