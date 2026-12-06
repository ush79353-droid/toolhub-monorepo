import { calculateSpindleSpeed } from './calculation';
import type {
  SpindleSpeedFieldErrors,
  SpindleSpeedInput,
  SpindleSpeedResult,
} from './types';

export interface SpindleSpeedValidation {
  isValid: boolean;
  errors: SpindleSpeedFieldErrors;
  result: SpindleSpeedResult | null;
  derived: Partial<SpindleSpeedInput>;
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

export function validateSpindleSpeedInput(
  input: SpindleSpeedInput,
): SpindleSpeedValidation {
  const diameter = parseNum(input.diameterMm);
  const speed = parseNum(input.cuttingSpeedMPerMin);
  const teeth = parseNum(input.teeth);
  const ft = parseNum(input.feedPerToothMm);
  const rpm = parseNum(input.spindleRpm);
  const fr = parseNum(input.feedRateMPerMin);

  if (
    diameter.blank &&
    speed.blank &&
    teeth.blank &&
    ft.blank &&
    rpm.blank &&
    fr.blank
  ) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: SpindleSpeedFieldErrors = {};

  const posOrNull = (
    p: ReturnType<typeof parseNum>,
    key: keyof SpindleSpeedInput,
    label: string,
  ): number | null => {
    if (p.blank) return null;
    if (p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return p.value;
  };

  const diameterMm = posOrNull(diameter, 'diameterMm', 'diameter');
  const cuttingSpeedMPerMin = posOrNull(
    speed,
    'cuttingSpeedMPerMin',
    'cutting speed',
  );
  const feedPerToothMm = posOrNull(ft, 'feedPerToothMm', 'feed per tooth');
  const spindleRpm = posOrNull(rpm, 'spindleRpm', 'spindle speed');
  const feedRateMPerMin = posOrNull(fr, 'feedRateMPerMin', 'feed rate');

  let teethN: number | null = null;
  if (!teeth.blank) {
    if (
      teeth.invalid ||
      teeth.value === null ||
      !(teeth.value >= 1) ||
      !Number.isInteger(teeth.value)
    ) {
      errors.teeth = 'Enter a positive integer tooth count.';
    } else {
      teethN = teeth.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null, derived: {} };
  }

  try {
    const result = calculateSpindleSpeed({
      diameterMm,
      cuttingSpeedMPerMin,
      teeth: teethN,
      feedPerToothMm,
      spindleRpm,
      feedRateMPerMin,
    });
    const derived: Partial<SpindleSpeedInput> = {
      diameterMm: String(result.diameterMm),
      cuttingSpeedMPerMin: String(result.cuttingSpeedMPerMin),
      teeth: String(result.teeth),
      feedPerToothMm: String(result.feedPerToothMm),
      spindleRpm: String(result.spindleRpm),
      feedRateMPerMin: String(result.feedRateMPerMin),
    };
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
      derived: {},
    };
  }
}
