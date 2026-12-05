import { evaluateSiderealFromStrings, parseUtcParts } from './calculation';
import type {
  SiderealTimeFieldErrors,
  SiderealTimeInput,
  SiderealTimeResult,
} from './types';

function isValidDateIso(iso: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (y < 1600 || y > 2499) return false;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === mo - 1 &&
    dt.getUTCDate() === d
  );
}

function isValidTime(t: string): boolean {
  const m = /^(\d{1,2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?$/.exec(t.trim());
  if (!m) return false;
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  const ss = m[3] != null ? Number(m[3]) : 0;
  return hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59 && ss >= 0 && ss <= 59;
}

export function validateSiderealTimeInput(
  input: SiderealTimeInput
): SiderealTimeFieldErrors {
  const errors: SiderealTimeFieldErrors = {};

  if (!input.date.trim()) {
    errors.date = 'Please enter a date.';
  } else if (!isValidDateIso(input.date)) {
    errors.date = 'Please enter a valid calendar date.';
  }

  if (!input.time.trim()) {
    errors.time = 'Please enter a time.';
  } else if (!isValidTime(input.time)) {
    errors.time = 'Please enter a valid time (HH:MM or HH:MM:SS).';
  }

  const offsetRaw = input.utcOffset.trim();
  if (offsetRaw === '') {
    errors.utcOffset = 'Please enter a UTC offset in hours.';
  } else {
    const o = Number(offsetRaw);
    if (!Number.isFinite(o) || o < -14 || o > 14) {
      errors.utcOffset = 'UTC offset must be between −14 and +14 hours.';
    }
  }

  const lonRaw = input.longitude.trim();
  if (lonRaw === '') {
    errors.longitude = 'Please enter longitude (−180° to +180°, east positive).';
  } else {
    const lon = Number(lonRaw);
    if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
      errors.longitude = 'Longitude must be between −180° and +180°.';
    }
  }

  const latRaw = input.latitude.trim();
  if (latRaw !== '') {
    const lat = Number(latRaw);
    if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
      errors.latitude = 'Latitude must be between −90° and +90°.';
    }
  }

  const raRaw = input.rightAscension.trim();
  if (raRaw !== '') {
    const ra = Number(raRaw);
    if (!Number.isFinite(ra) || ra < 0 || ra >= 24) {
      errors.rightAscension = 'Right ascension must be 0–24 hours (optional).';
    }
  }

  if (
    !errors.date &&
    !errors.time &&
    !errors.utcOffset &&
    Number.isFinite(Number(offsetRaw))
  ) {
    const parts = parseUtcParts(
      input.date.trim(),
      input.time.trim(),
      Number(offsetRaw)
    );
    if (!parts) {
      errors.form = 'Could not convert this date/time and UTC offset.';
    }
  }

  return errors;
}

export function hasFieldErrors(errors: SiderealTimeFieldErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function evaluateSiderealTime(input: SiderealTimeInput): {
  errors: SiderealTimeFieldErrors;
  result: SiderealTimeResult | null;
} {
  if (!input.date.trim() && !input.time.trim() && !input.longitude.trim()) {
    return { errors: {}, result: null };
  }

  const errors = validateSiderealTimeInput(input);
  if (hasFieldErrors(errors)) {
    return { errors, result: null };
  }

  try {
    return { errors: {}, result: evaluateSiderealFromStrings(input) };
  } catch {
    return {
      errors: { form: 'Unable to calculate sidereal time for these inputs.' },
      result: null,
    };
  }
}
