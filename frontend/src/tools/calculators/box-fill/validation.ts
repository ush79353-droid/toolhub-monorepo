import { calculateBoxFill } from './calculation';
import type {
  BoxFillFieldErrors,
  BoxFillInput,
  BoxFillResult,
} from './types';

export interface BoxFillValidation {
  isValid: boolean;
  errors: BoxFillFieldErrors;
  result: BoxFillResult | null;
}

function parseWhole(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || !Number.isInteger(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateBoxFillInput(input: BoxFillInput): BoxFillValidation {
  const conductors = parseWhole(input.conductorCount);
  const devices = parseWhole(input.deviceCount);
  const grounds = parseWhole(input.groundingCount);

  if (conductors.blank && devices.blank && grounds.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BoxFillFieldErrors = {};
  if (
    conductors.blank ||
    conductors.invalid ||
    conductors.value === null ||
    conductors.value < 0
  ) {
    errors.conductorCount = 'Enter a non-negative whole number of conductors.';
  }
  if (
    devices.blank ||
    devices.invalid ||
    devices.value === null ||
    devices.value < 0
  ) {
    errors.deviceCount = 'Enter a non-negative whole number of devices.';
  }
  if (
    grounds.blank ||
    grounds.invalid ||
    grounds.value === null ||
    grounds.value < 0
  ) {
    errors.groundingCount = 'Enter a non-negative whole number of grounds.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBoxFill({
      conductorCount: conductors.value!,
      largestConductorAwg: input.largestConductorAwg,
      internalClamps: input.internalClamps,
      supportFittings: input.supportFittings,
      deviceCount: devices.value!,
      groundingCount: grounds.value!,
      largestGroundAwg: input.largestGroundAwg,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate box fill.',
      },
      result: null,
    };
  }
}
