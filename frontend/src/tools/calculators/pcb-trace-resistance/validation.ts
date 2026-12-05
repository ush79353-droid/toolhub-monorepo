import { convertPcbTraceResistance } from './calculation';
import type {
  PcbTraceResistanceInput,
  PcbTraceResistanceResult,
  PtrFieldErrors,
} from './types';
import { toCelsius } from './units';

function parsePos(raw: string, label: string): number | string {
  const t = raw.trim();
  if (t === '') return `${label} is required.`;
  const n = Number(t);
  if (!Number.isFinite(n)) return `${label} must be a finite number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return n;
}

export function validatePcbTraceResistanceInputs(
  input: PcbTraceResistanceInput
): PtrFieldErrors {
  const errors: PtrFieldErrors = {};

  const w = parsePos(input.width, 'Trace width');
  if (typeof w === 'string') errors.width = w;

  const L = parsePos(input.length, 'Trace length');
  if (typeof L === 'string') errors.length = L;

  const th = parsePos(input.thickness, 'Trace thickness');
  if (typeof th === 'string') errors.thickness = th;

  const ambRaw = input.ambient.trim();
  if (ambRaw === '') {
    errors.ambient = 'Ambient temperature is required.';
  } else {
    const a = Number(ambRaw);
    if (!Number.isFinite(a)) {
      errors.ambient = 'Ambient temperature must be a finite number.';
    } else {
      const c = toCelsius(a, input.ambientUnit);
      if (c < -273.15) {
        errors.ambient = 'Temperature is below absolute zero.';
      }
    }
  }

  const rho = parsePos(input.resistivity, 'Copper resistivity');
  if (typeof rho === 'string') errors.resistivity = rho;

  const alphaRaw = input.alpha.trim();
  if (alphaRaw === '') {
    errors.alpha = 'Temperature coefficient is required.';
  } else {
    const al = Number(alphaRaw);
    if (!Number.isFinite(al) || al < 0) {
      errors.alpha = 'Temperature coefficient must be ≥ 0.';
    }
  }

  const t0Raw = input.t0.trim();
  if (t0Raw === '') {
    errors.t0 = 'Reference temperature is required.';
  } else {
    const t0 = Number(t0Raw);
    if (!Number.isFinite(t0)) {
      errors.t0 = 'Reference temperature must be finite.';
    }
  }

  const curRaw = input.current.trim();
  if (curRaw !== '') {
    const c = Number(curRaw);
    if (!Number.isFinite(c) || c <= 0) {
      errors.current = 'Current must be greater than zero when provided.';
    }
  }

  return errors;
}

export function evaluatePcbTraceResistance(input: PcbTraceResistanceInput): {
  errors: PtrFieldErrors;
  result: PcbTraceResistanceResult | null;
} {
  const errors = validatePcbTraceResistanceInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const converted = convertPcbTraceResistance(input);
  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
