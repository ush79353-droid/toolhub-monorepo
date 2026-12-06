import { calculateHeatLoss } from './calculation';
import type {
  HeatLossFieldErrors,
  HeatLossInput,
  HeatLossResult,
} from './types';

export interface HeatLossValidation {
  isValid: boolean;
  errors: HeatLossFieldErrors;
  result: HeatLossResult | null;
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

export function validateHeatLossInput(
  input: HeatLossInput,
): HeatLossValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const H = parseNum(input.heightM);
  const walls = parseNum(input.externalWalls);
  const windows = parseNum(input.windows);
  const doors = parseNum(input.doors);
  const tin = parseNum(input.internalTempC);
  const tout = parseNum(input.ambientTempC);
  const customU = parseNum(input.customUValue);

  if (
    L.blank &&
    W.blank &&
    H.blank &&
    tin.blank &&
    tout.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: HeatLossFieldErrors = {};
  if (L.blank || L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive length.';
  }
  if (W.blank || W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive width.';
  }
  if (H.blank || H.invalid || H.value === null || !(H.value > 0)) {
    errors.heightM = 'Enter a positive height.';
  }
  if (
    walls.blank ||
    walls.invalid ||
    walls.value === null ||
    !Number.isInteger(walls.value) ||
    walls.value < 1 ||
    walls.value > 4
  ) {
    errors.externalWalls = 'Enter 1–4 external walls.';
  }
  let windowCount = 0;
  if (!windows.blank) {
    if (
      windows.invalid ||
      windows.value === null ||
      windows.value < 0 ||
      !Number.isInteger(windows.value)
    ) {
      errors.windows = 'Enter a non-negative whole number of windows.';
    } else windowCount = windows.value;
  }
  let doorCount = 0;
  if (!doors.blank) {
    if (
      doors.invalid ||
      doors.value === null ||
      doors.value < 0 ||
      !Number.isInteger(doors.value)
    ) {
      errors.doors = 'Enter a non-negative whole number of doors.';
    } else doorCount = doors.value;
  }
  if (tin.blank || tin.invalid || tin.value === null) {
    errors.internalTempC = 'Enter internal temperature.';
  }
  if (tout.blank || tout.invalid || tout.value === null) {
    errors.ambientTempC = 'Enter ambient temperature.';
  }

  let customUValue: number | null = null;
  if (input.insulation === 'custom') {
    if (
      customU.blank ||
      customU.invalid ||
      customU.value === null ||
      !(customU.value > 0)
    ) {
      errors.customUValue = 'Enter a positive custom U-value.';
    } else customUValue = customU.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateHeatLoss({
      lengthM: L.value!,
      widthM: W.value!,
      heightM: H.value!,
      roomLevel: input.roomLevel,
      insulation: input.insulation,
      customUValue,
      externalWalls: walls.value!,
      windows: windowCount,
      doors: doorCount,
      internalTempC: tin.value!,
      ambientTempC: tout.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate heat loss.',
      },
      result: null,
    };
  }
}
