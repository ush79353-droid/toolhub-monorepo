import {
  calculateHotCar,
  cloudPercentForPreset,
  convertTemp,
} from './calculation';
import type {
  HotCarFieldErrors,
  HotCarInput,
  HotCarResult,
} from './types';

export interface HotCarValidation {
  isValid: boolean;
  errors: HotCarFieldErrors;
  result: HotCarResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

function parsePositiveInt(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim();
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (!/^\d+$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateHotCarInput(input: HotCarInput): HotCarValidation {
  const errors: HotCarFieldErrors = {};
  const outside = parseNumber(input.outsideTemp);
  const elapsed = parsePositiveInt(input.elapsedMinutes);

  if (outside.blank && elapsed.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (outside.invalid) {
    errors.outsideTemp = 'Enter a valid outside temperature.';
  } else if (outside.blank) {
    errors.outsideTemp = 'Enter outside temperature.';
  }

  if (elapsed.invalid) {
    errors.elapsedMinutes = 'Enter whole minutes (0 or more).';
  } else if (elapsed.blank) {
    errors.elapsedMinutes = 'Enter time in the vehicle (minutes).';
  } else if (elapsed.value != null && elapsed.value > 180) {
    errors.elapsedMinutes = 'Enter time up to 180 minutes for this illustration.';
  }

  let cloudPercent = cloudPercentForPreset(input.cloudPreset, 20);
  if (input.cloudPreset === 'custom') {
    const cloud = parseNumber(input.cloudCoverPercent);
    if (cloud.invalid || cloud.value === null) {
      errors.cloudCoverPercent = 'Enter cloud cover from 0 to 100%.';
    } else if (cloud.value < 0 || cloud.value > 100) {
      errors.cloudCoverPercent = 'Cloud cover must be 0–100%.';
    } else {
      cloudPercent = cloud.value;
    }
  }

  let month = 7;
  let day = 15;
  let latitude = 33.95;

  if (input.method === 'solar-radiation') {
    const m = parsePositiveInt(input.solarMonth);
    const d = parsePositiveInt(input.solarDay);
    const lat = parseNumber(input.latitude);

    if (m.invalid || m.blank || m.value === null || m.value < 1 || m.value > 12) {
      errors.solarMonth = 'Enter month 1–12.';
    } else {
      month = m.value;
    }

    if (d.invalid || d.blank || d.value === null || d.value < 1 || d.value > 31) {
      errors.solarDay = 'Enter day 1–31.';
    } else {
      day = d.value;
    }

    if (lat.invalid || lat.blank || lat.value === null) {
      errors.latitude = 'Enter latitude in degrees (−90 to 90).';
    } else if (lat.value < -90 || lat.value > 90) {
      errors.latitude = 'Latitude must be between −90 and 90.';
    } else {
      latitude = lat.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const ambientC = convertTemp(outside.value!, input.tempUnit, 'C');
  const result = calculateHotCar({
    ambientTempC: ambientC,
    carColor: input.carColor,
    windowState: input.windowState,
    method: input.method,
    cloudCoverPercent: cloudPercent,
    latitudeDeg: latitude,
    month,
    day,
    elapsedMinutes: elapsed.value!,
  });

  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not estimate temperatures.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}

export function convertOutsideTempUnit(
  input: HotCarInput,
  nextUnit: HotCarInput['tempUnit'],
): HotCarInput {
  if (input.tempUnit === nextUnit) return input;
  const parsed = parseNumber(input.outsideTemp);
  if (parsed.value === null || !Number.isFinite(parsed.value)) {
    return { ...input, tempUnit: nextUnit };
  }
  const converted = convertTemp(parsed.value, input.tempUnit, nextUnit);
  return {
    ...input,
    tempUnit: nextUnit,
    outsideTemp: String(Number(converted.toPrecision(8))),
  };
}