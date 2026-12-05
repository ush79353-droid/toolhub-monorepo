import {
  calculateWindChill,
  generateWindChillResult,
  getWindSpeedPreset,
} from './calculation';
import type {
  WindChillFieldErrors,
  WindChillInput,
  WindChillResult,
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
    cleaned === '+' ||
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

export function resolveWindSpeed(input: WindChillInput): {
  speed: number | null;
  error?: string;
  incomplete?: boolean;
} {
  if (input.windPreset !== 'custom') {
    const preset = getWindSpeedPreset(input.windPreset, input.windUnit);
    if (preset == null) {
      return { speed: null, error: 'Unknown wind preset.' };
    }
    return { speed: preset };
  }

  const w = parseNum(input.customWind);
  if (w.blank) {
    return { speed: null, error: 'Please enter a wind speed.' };
  }
  if (w.incomplete) {
    return { speed: null, incomplete: true };
  }
  if (w.invalid || w.value == null) {
    return { speed: null, error: 'Please enter a valid wind speed.' };
  }
  if (w.value < 0) {
    return { speed: null, error: 'Wind speed cannot be negative.' };
  }
  return { speed: w.value };
}

export function evaluateWindChill(input: WindChillInput): {
  errors: WindChillFieldErrors;
  result: WindChillResult | null;
} {
  const errors: WindChillFieldErrors = {};

  const temp = parseNum(input.temperature);
  if (temp.blank) {
    errors.temperature = 'Please enter the air temperature.';
  } else if (temp.incomplete) {
    // wait
  } else if (temp.invalid || temp.value == null) {
    errors.temperature = 'Please enter a valid air temperature.';
  }

  const wind = resolveWindSpeed(input);
  if (wind.error) {
    errors.customWind = wind.error;
  }

  if (
    Object.keys(errors).length > 0 ||
    temp.value == null ||
    temp.incomplete ||
    wind.speed == null ||
    wind.incomplete
  ) {
    return { errors, result: null };
  }

  try {
    // Sanity: formula helpers throw on bad math; generate handles applicability.
    void calculateWindChill(
      temp.value,
      input.tempUnit,
      wind.speed,
      input.windUnit
    );
    return {
      errors,
      result: generateWindChillResult({
        temperature: temp.value,
        tempUnit: input.tempUnit,
        windSpeed: wind.speed,
        windUnit: input.windUnit,
        windPreset: input.windPreset,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate wind chill.' },
      result: null,
    };
  }
}
