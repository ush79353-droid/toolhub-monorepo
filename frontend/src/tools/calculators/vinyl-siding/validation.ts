import { calculateVinylSiding } from './calculation';
import {
  DEFAULT_DOOR_H_M,
  DEFAULT_DOOR_W_M,
  DEFAULT_WINDOW_H_M,
  DEFAULT_WINDOW_W_M,
  type VinylSidingFieldErrors,
  type VinylSidingInput,
  type VinylSidingResult,
} from './types';

export interface VinylSidingValidation {
  isValid: boolean;
  errors: VinylSidingFieldErrors;
  result: VinylSidingResult | null;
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
  errors: VinylSidingFieldErrors,
  key: keyof VinylSidingInput,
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
  errors: VinylSidingFieldErrors,
  key: keyof VinylSidingInput,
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

export function validateVinylSidingInput(
  input: VinylSidingInput,
): VinylSidingValidation {
  if (input.wallHeightM.trim() === '' && input.wallWidthM.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: VinylSidingFieldErrors = {};
  const wallHeightM = requirePos(
    errors,
    'wallHeightM',
    input.wallHeightM,
    'wall height',
  );
  const wallWidthM = requirePos(
    errors,
    'wallWidthM',
    input.wallWidthM,
    'wall width',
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

  let doorWidthM = DEFAULT_DOOR_W_M;
  let doorHeightM = DEFAULT_DOOR_H_M;
  let windowWidthM = DEFAULT_WINDOW_W_M;
  let windowHeightM = DEFAULT_WINDOW_H_M;
  if (input.setOpeningDims) {
    doorWidthM =
      requirePos(errors, 'doorWidthM', input.doorWidthM, 'door width') ??
      doorWidthM;
    doorHeightM =
      requirePos(errors, 'doorHeightM', input.doorHeightM, 'door height') ??
      doorHeightM;
    windowWidthM =
      requirePos(errors, 'windowWidthM', input.windowWidthM, 'window width') ??
      windowWidthM;
    windowHeightM =
      requirePos(
        errors,
        'windowHeightM',
        input.windowHeightM,
        'window height',
      ) ?? windowHeightM;
  }

  const panelLengthCm = requirePos(
    errors,
    'panelLengthCm',
    input.panelLengthCm,
    'panel length',
  );
  const panelHeightCm = requirePos(
    errors,
    'panelHeightCm',
    input.panelHeightCm,
    'panel height',
  );
  const pricePerM2Pkr = requirePos(
    errors,
    'pricePerM2Pkr',
    input.pricePerM2Pkr,
    'vinyl price',
  );
  const wasteParsed = parseNum(input.wastePct);
  let wastePct = 0;
  if (
    wasteParsed.blank ||
    wasteParsed.invalid ||
    wasteParsed.value === null ||
    wasteParsed.value < 0
  ) {
    errors.wastePct = 'Enter a non-negative waste percent.';
  } else {
    wastePct = wasteParsed.value;
  }

  const jChannelPricePerM = requirePos(
    errors,
    'jChannelPricePerM',
    input.jChannelPricePerM,
    'J-channel price',
  );
  const undersillPricePerM = requirePos(
    errors,
    'undersillPricePerM',
    input.undersillPricePerM,
    'undersill price',
  );
  const starterPricePerM = requirePos(
    errors,
    'starterPricePerM',
    input.starterPricePerM,
    'starter strip price',
  );

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateVinylSiding({
      wallHeightM: wallHeightM!,
      wallWidthM: wallWidthM!,
      doorCount: doorCount!,
      windowCount: windowCount!,
      doorWidthM,
      doorHeightM,
      windowWidthM,
      windowHeightM,
      panelLengthM: panelLengthCm! / 100,
      panelHeightM: panelHeightCm! / 100,
      pricePerM2Pkr: pricePerM2Pkr!,
      wastePct,
      jChannelPricePerM: jChannelPricePerM!,
      undersillPricePerM: undersillPricePerM!,
      starterPricePerM: starterPricePerM!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate vinyl siding.',
      },
      result: null,
    };
  }
}
