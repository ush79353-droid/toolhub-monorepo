import {
  convertDMSToDecimalDegrees,
  generateDistanceResult,
  latSign,
  lonSign,
} from './calculation';
import type {
  LatLonDistanceFieldErrors,
  LatLonDistanceInput,
  LatLonDistanceResult,
  PointDms,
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

export function validateLatitudeDecimal(
  raw: string,
  blankMsg: string
): { value: number | null; error?: string } {
  const p = parseNum(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.incomplete) return { value: null };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid latitude.' };
  }
  if (p.value < -90 || p.value > 90) {
    return { value: null, error: 'Latitude must be between −90° and 90°.' };
  }
  return { value: p.value };
}

export function validateLongitudeDecimal(
  raw: string,
  blankMsg: string
): { value: number | null; error?: string } {
  const p = parseNum(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.incomplete) return { value: null };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid longitude.' };
  }
  if (p.value < -180 || p.value > 180) {
    return { value: null, error: 'Longitude must be between −180° and 180°.' };
  }
  return { value: p.value };
}

function parseNonNegComponent(
  raw: string,
  label: string
): { value: number | null; error?: string; blank: boolean } {
  const p = parseNum(raw);
  if (p.blank) return { value: null, blank: true };
  if (p.incomplete) return { value: null, blank: false };
  if (p.invalid || p.value == null) {
    return { value: null, blank: false, error: `Invalid ${label}.` };
  }
  if (p.value < 0) {
    return { value: null, blank: false, error: `${label} cannot be negative.` };
  }
  return { value: p.value, blank: false };
}

type DmsErrorKeys = {
  lat: 'aLat' | 'bLat';
  lon: 'aLon' | 'bLon';
  latDeg: 'aLatDeg' | 'bLatDeg';
  latMin: 'aLatMin' | 'bLatMin';
  latSec: 'aLatSec' | 'bLatSec';
  lonDeg: 'aLonDeg' | 'bLonDeg';
  lonMin: 'aLonMin' | 'bLonMin';
  lonSec: 'aLonSec' | 'bLonSec';
};

function dmsKeys(prefix: 'a' | 'b'): DmsErrorKeys {
  return prefix === 'a'
    ? {
        lat: 'aLat',
        lon: 'aLon',
        latDeg: 'aLatDeg',
        latMin: 'aLatMin',
        latSec: 'aLatSec',
        lonDeg: 'aLonDeg',
        lonMin: 'aLonMin',
        lonSec: 'aLonSec',
      }
    : {
        lat: 'bLat',
        lon: 'bLon',
        latDeg: 'bLatDeg',
        latMin: 'bLatMin',
        latSec: 'bLatSec',
        lonDeg: 'bLonDeg',
        lonMin: 'bLonMin',
        lonSec: 'bLonSec',
      };
}

export function validateDmsPoint(
  dms: PointDms,
  prefix: 'a' | 'b',
  errors: LatLonDistanceFieldErrors
): { lat: number | null; lon: number | null } {
  const k = dmsKeys(prefix);
  const label = prefix === 'a' ? 'A' : 'B';

  const latDeg = parseNonNegComponent(dms.latDeg, 'latitude degrees');
  const latMin = parseNonNegComponent(dms.latMin, 'latitude minutes');
  const latSec = parseNonNegComponent(dms.latSec, 'latitude seconds');
  const lonDeg = parseNonNegComponent(dms.lonDeg, 'longitude degrees');
  const lonMin = parseNonNegComponent(dms.lonMin, 'longitude minutes');
  const lonSec = parseNonNegComponent(dms.lonSec, 'longitude seconds');

  const anyLat = !latDeg.blank || !latMin.blank || !latSec.blank;
  const anyLon = !lonDeg.blank || !lonMin.blank || !lonSec.blank;

  if (!anyLat && !anyLon) {
    errors[k.lat] = `Please enter Point ${label} latitude.`;
    errors[k.lon] = `Please enter Point ${label} longitude.`;
    return { lat: null, lon: null };
  }

  let lat: number | null = null;
  let lon: number | null = null;

  if (latDeg.blank || latMin.blank || latSec.blank) {
    if (anyLat) errors[k.latDeg] = 'Enter degrees, minutes, and seconds.';
    else errors[k.lat] = `Please enter Point ${label} latitude.`;
  } else if (latDeg.error) {
    errors[k.latDeg] = latDeg.error;
  } else if (latMin.error) {
    errors[k.latMin] = latMin.error;
  } else if (latSec.error) {
    errors[k.latSec] = latSec.error;
  } else if (
    latDeg.value != null &&
    latMin.value != null &&
    latSec.value != null
  ) {
    if (latDeg.value > 90) {
      errors[k.latDeg] = 'Latitude degrees cannot exceed 90.';
    } else if (latMin.value >= 60) {
      errors[k.latMin] = 'Minutes must be 0–59.';
    } else if (latSec.value >= 60) {
      errors[k.latSec] = 'Seconds must be 0–59.999…';
    } else if (
      latDeg.value === 90 &&
      (latMin.value !== 0 || latSec.value !== 0)
    ) {
      errors[k.latMin] = 'At 90° latitude, minutes and seconds must be 0.';
    } else {
      lat = convertDMSToDecimalDegrees(
        latDeg.value,
        latMin.value,
        latSec.value,
        latSign(dms.latHem)
      );
      if (lat < -90 || lat > 90) {
        errors[k.lat] = 'Latitude must be between −90° and 90°.';
        lat = null;
      }
    }
  }

  if (lonDeg.blank || lonMin.blank || lonSec.blank) {
    if (anyLon) errors[k.lonDeg] = 'Enter degrees, minutes, and seconds.';
    else errors[k.lon] = `Please enter Point ${label} longitude.`;
  } else if (lonDeg.error) {
    errors[k.lonDeg] = lonDeg.error;
  } else if (lonMin.error) {
    errors[k.lonMin] = lonMin.error;
  } else if (lonSec.error) {
    errors[k.lonSec] = lonSec.error;
  } else if (
    lonDeg.value != null &&
    lonMin.value != null &&
    lonSec.value != null
  ) {
    if (lonDeg.value > 180) {
      errors[k.lonDeg] = 'Longitude degrees cannot exceed 180.';
    } else if (lonMin.value >= 60) {
      errors[k.lonMin] = 'Minutes must be 0–59.';
    } else if (lonSec.value >= 60) {
      errors[k.lonSec] = 'Seconds must be 0–59.999…';
    } else if (
      lonDeg.value === 180 &&
      (lonMin.value !== 0 || lonSec.value !== 0)
    ) {
      errors[k.lonMin] = 'At 180° longitude, minutes and seconds must be 0.';
    } else {
      lon = convertDMSToDecimalDegrees(
        lonDeg.value,
        lonMin.value,
        lonSec.value,
        lonSign(dms.lonHem)
      );
      if (lon < -180 || lon > 180) {
        errors[k.lon] = 'Longitude must be between −180° and 180°.';
        lon = null;
      }
    }
  }

  return { lat, lon };
}

export function evaluateLatLonDistance(input: LatLonDistanceInput): {
  errors: LatLonDistanceFieldErrors;
  result: LatLonDistanceResult | null;
  canonical?: { aLat: number; aLon: number; bLat: number; bLon: number };
} {
  const errors: LatLonDistanceFieldErrors = {};
  let aLat: number | null = null;
  let aLon: number | null = null;
  let bLat: number | null = null;
  let bLon: number | null = null;

  if (input.format === 'degrees') {
    const aL = validateLatitudeDecimal(
      input.aLat,
      'Please enter Point A latitude.'
    );
    const aO = validateLongitudeDecimal(
      input.aLon,
      'Please enter Point A longitude.'
    );
    const bL = validateLatitudeDecimal(
      input.bLat,
      'Please enter Point B latitude.'
    );
    const bO = validateLongitudeDecimal(
      input.bLon,
      'Please enter Point B longitude.'
    );
    if (aL.error) errors.aLat = aL.error;
    if (aO.error) errors.aLon = aO.error;
    if (bL.error) errors.bLat = bL.error;
    if (bO.error) errors.bLon = bO.error;
    aLat = aL.value;
    aLon = aO.value;
    bLat = bL.value;
    bLon = bO.value;
  } else {
    const a = validateDmsPoint(input.aDms, 'a', errors);
    const b = validateDmsPoint(input.bDms, 'b', errors);
    aLat = a.lat;
    aLon = a.lon;
    bLat = b.lat;
    bLon = b.lon;
  }

  if (
    aLat == null ||
    aLon == null ||
    bLat == null ||
    bLon == null ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateDistanceResult(
        aLat,
        aLon,
        bLat,
        bLon,
        input.distanceUnit
      ),
      canonical: { aLat, aLon, bLat, bLon },
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate distance.' },
      result: null,
    };
  }
}
