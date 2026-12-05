import {
  areaToM2,
  buildCompareResult,
  buildEnergyResult,
  buildMomentResultFromComponents,
  buildMomentResultFromMoment,
  generateEarthquakeResult,
  shearModulusToPa,
  slipToM,
} from './calculation';
import type {
  EarthquakeFieldErrors,
  EarthquakeInput,
  EarthquakeResult,
} from './types';

const MAG_MIN = -3;
const MAG_MAX = 12;

function parseNumber(raw: string): {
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

export function validateMagnitude(
  raw: string,
  blankMsg?: string
): { value: number | null; error?: string } {
  const p = parseNumber(raw);
  if (p.blank) {
    return blankMsg
      ? { value: null, error: blankMsg }
      : { value: null };
  }
  if (p.incomplete) return { value: null };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid magnitude.' };
  }
  if (p.value < MAG_MIN || p.value > MAG_MAX) {
    return {
      value: null,
      error: `Magnitude must be between ${MAG_MIN} and ${MAG_MAX}.`,
    };
  }
  return { value: p.value };
}

function validatePositive(
  raw: string,
  blankMsg: string,
  invalidMsg: string
): { value: number | null; error?: string } {
  const p = parseNumber(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.incomplete) return { value: null };
  if (p.invalid || p.value == null) {
    return { value: null, error: invalidMsg };
  }
  if (!(p.value > 0)) {
    return { value: null, error: 'Value must be greater than zero.' };
  }
  return { value: p.value };
}

/**
 * Evaluate independently: energy, compare, and moment panels.
 * Incomplete optional panels yield null results without blocking others.
 */
export function evaluateEarthquake(input: EarthquakeInput): {
  errors: EarthquakeFieldErrors;
  result: EarthquakeResult | null;
} {
  const errors: EarthquakeFieldErrors = {};

  // --- Energy panel ---
  let energy = null;
  const mag = validateMagnitude(input.magnitude);
  if (input.magnitude.trim() !== '') {
    if (mag.error) errors.magnitude = mag.error;
    else if (mag.value != null) {
      try {
        energy = buildEnergyResult(mag.value, input.energyUnit);
      } catch {
        errors.magnitude = 'Unable to calculate energy for this magnitude.';
      }
    }
  }

  // --- Compare panel ---
  let compare = null;
  const m1Raw = input.magnitude1.trim();
  const m2Raw = input.magnitude2.trim();
  if (m1Raw !== '' || m2Raw !== '') {
    const m1 = validateMagnitude(
      input.magnitude1,
      'Please enter the first magnitude.'
    );
    const m2 = validateMagnitude(
      input.magnitude2,
      'Please enter the second magnitude.'
    );
    if (m1.error) errors.magnitude1 = m1.error;
    if (m2.error) errors.magnitude2 = m2.error;
    if (m1.value != null && m2.value != null) {
      try {
        compare = buildCompareResult(m1.value, m2.value);
      } catch {
        errors.form = 'Unable to compare these magnitudes.';
      }
    }
  }

  // --- Moment panel ---
  let moment = null;
  if (input.momentMode === 'moment') {
    if (input.seismicMoment.trim() !== '') {
      const m0 = validatePositive(
        input.seismicMoment,
        'Please enter seismic moment.',
        'Please enter a valid seismic moment.'
      );
      if (m0.error) errors.seismicMoment = m0.error;
      else if (m0.value != null) {
        try {
          moment = buildMomentResultFromMoment(m0.value);
        } catch {
          errors.seismicMoment = 'Unable to calculate Mw from this moment.';
        }
      }
    }
  } else {
    const anyComponent =
      input.shearModulus.trim() !== '' ||
      input.ruptureArea.trim() !== '' ||
      input.averageSlip.trim() !== '';
    if (anyComponent) {
      const mu = validatePositive(
        input.shearModulus,
        'Please enter shear modulus μ.',
        'Please enter a valid shear modulus.'
      );
      const area = validatePositive(
        input.ruptureArea,
        'Please enter rupture area A.',
        'Please enter a valid rupture area.'
      );
      const slip = validatePositive(
        input.averageSlip,
        'Please enter average slip D.',
        'Please enter a valid average slip.'
      );
      if (mu.error) errors.shearModulus = mu.error;
      if (area.error) errors.ruptureArea = area.error;
      if (slip.error) errors.averageSlip = slip.error;
      if (mu.value != null && area.value != null && slip.value != null) {
        try {
          moment = buildMomentResultFromComponents(
            shearModulusToPa(mu.value, input.shearModulusUnit),
            areaToM2(area.value, input.areaUnit),
            slipToM(slip.value, input.slipUnit)
          );
        } catch {
          errors.form = 'Unable to calculate seismic moment from μ·A·D.';
        }
      }
    }
  }

  if (!energy && !compare && !moment) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateEarthquakeResult({ energy, compare, moment }),
  };
}
