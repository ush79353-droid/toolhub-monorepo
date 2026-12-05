import {
  altitudeToMeters,
  generateSunbathingResult,
  resolveAltitudeMeters,
  resolveSpf,
} from './calculation';
import type {
  SunbathingFieldErrors,
  SunbathingInput,
  SunbathingResult,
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

export function evaluateSunbathing(input: SunbathingInput): {
  errors: SunbathingFieldErrors;
  result: SunbathingResult | null;
} {
  const errors: SunbathingFieldErrors = {};

  const uvi = parseNum(input.uvIndex);
  if (uvi.blank) {
    errors.uvIndex = 'Please enter the UV index.';
  } else if (uvi.incomplete) {
    // wait
  } else if (uvi.invalid || uvi.value == null) {
    errors.uvIndex = 'Please enter a valid UV index.';
  } else if (uvi.value < 0) {
    errors.uvIndex = 'UV index cannot be negative.';
  }

  let customAltM: number | null = null;
  if (input.altitudePreset === 'custom') {
    const a = parseNum(input.customAltitude);
    if (a.blank) {
      errors.customAltitude = 'Please enter altitude.';
    } else if (a.incomplete) {
      // wait
    } else if (a.invalid || a.value == null) {
      errors.customAltitude = 'Please enter a valid altitude.';
    } else if (a.value < 0) {
      errors.customAltitude = 'Altitude cannot be negative.';
    } else {
      customAltM = altitudeToMeters(a.value, input.altitudeUnit);
    }
  }

  let spf: number | null = null;
  if (input.useSunscreen === 'yes') {
    if (input.spfPreset === 'custom') {
      const s = parseNum(input.customSpf);
      if (s.blank) {
        errors.customSpf = 'Please enter an SPF value.';
      } else if (s.incomplete) {
        // wait
      } else if (s.invalid || s.value == null) {
        errors.customSpf = 'Please enter a valid SPF.';
      } else if (!(s.value > 0)) {
        errors.customSpf = 'SPF must be greater than zero.';
      } else {
        spf = s.value;
      }
    } else {
      spf = resolveSpf(input.spfPreset, null);
    }
  }

  let durationMinutes: number | null = null;
  const dur = parseNum(input.durationMinutes);
  if (dur.blank) {
    durationMinutes = null;
  } else if (dur.incomplete) {
    // wait — block result until complete
  } else if (dur.invalid || dur.value == null) {
    errors.durationMinutes = 'Please enter a valid duration in minutes.';
  } else if (dur.value < 0) {
    errors.durationMinutes = 'Duration cannot be negative.';
  } else {
    durationMinutes = dur.value;
  }

  const altitudeMeters = resolveAltitudeMeters(
    input.altitudePreset,
    customAltM
  );

  const blocking =
    Object.keys(errors).length > 0 ||
    uvi.value == null ||
    uvi.incomplete ||
    (input.altitudePreset === 'custom' && customAltM == null) ||
    (input.useSunscreen === 'yes' && spf == null) ||
    dur.incomplete;

  if (blocking) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateSunbathingResult({
        uvIndex: uvi.value!,
        weather: input.weather,
        altitudePreset: input.altitudePreset,
        altitudeMeters,
        phototype: input.phototype,
        useSunscreen: input.useSunscreen === 'yes',
        spf,
        spfPreset: input.spfPreset,
        durationMinutes,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to estimate UV exposure.' },
      result: null,
    };
  }
}
