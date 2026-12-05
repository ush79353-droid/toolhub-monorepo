import {
  generateRainToSnowResult,
  resolveRatio,
} from './calculation';
import type {
  RainToSnowFieldErrors,
  RainToSnowInput,
  RainToSnowResult,
} from './types';

function parseNum(raw: string): {
  value: number | null;
  blank: boolean;
  incomplete: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') {
    return { value: null, blank: true, incomplete: false, invalid: false };
  }
  if (
    cleaned === '.' ||
    cleaned === '-' ||
    cleaned === '-.' ||
    cleaned.endsWith('.') ||
    /e[+-]?$/i.test(cleaned)
  ) {
    return { value: null, blank: false, incomplete: true, invalid: false };
  }
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, incomplete: false, invalid: true };
  }
  if (/[^\d.eE+-]/.test(cleaned)) {
    return { value: null, blank: false, incomplete: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) {
    return { value: null, blank: false, incomplete: false, invalid: true };
  }
  return { value: n, blank: false, incomplete: false, invalid: false };
}

export function evaluateRainToSnow(input: RainToSnowInput): {
  errors: RainToSnowFieldErrors;
  result: RainToSnowResult | null;
} {
  const errors: RainToSnowFieldErrors = {};

  const precip = parseNum(input.precip);
  if (precip.blank) {
    errors.precip = 'Please enter the liquid-equivalent precipitation.';
  } else if (precip.incomplete) {
    // wait
  } else if (precip.invalid || precip.value == null) {
    errors.precip = 'Please enter a valid precipitation amount.';
  } else if (precip.value < 0) {
    errors.precip = 'Precipitation cannot be negative.';
  }

  let custom: number | null = null;
  if (input.ratioPreset === 'custom') {
    const r = parseNum(input.customRatio);
    if (r.blank) {
      errors.customRatio = 'Please enter a custom snow-to-liquid ratio.';
    } else if (r.incomplete) {
      // wait
    } else if (r.invalid || r.value == null) {
      errors.customRatio = 'Please enter a valid ratio.';
    } else if (!(r.value > 0)) {
      errors.customRatio = 'Ratio must be greater than zero.';
    } else {
      custom = r.value;
    }
  }

  const ratio = resolveRatio(input.ratioPreset, custom);

  if (
    Object.keys(errors).length > 0 ||
    precip.value == null ||
    precip.incomplete ||
    ratio == null
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateRainToSnowResult({
        precip: precip.value,
        precipUnit: input.precipUnit,
        ratio,
        snowUnit: input.snowUnit,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate snowfall.' },
      result: null,
    };
  }
}
