import { convertPcbTraceCurrent } from './calculation';
import type {
  PcbTraceCurrentInput,
  PcbTraceCurrentResult,
  PtcFieldErrors,
} from './types';

function parsePos(raw: string, label: string): number | string {
  const t = raw.trim();
  if (t === '') return `${label} is required.`;
  const n = Number(t);
  if (!Number.isFinite(n)) return `${label} must be a finite number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return n;
}

function parseNonNeg(raw: string, label: string): number | string {
  const t = raw.trim();
  if (t === '') return `${label} is required.`;
  const n = Number(t);
  if (!Number.isFinite(n)) return `${label} must be a finite number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return n;
}

export function validatePcbTraceInputs(
  input: PcbTraceCurrentInput
): PtcFieldErrors {
  const errors: PtcFieldErrors = {};

  const w = parsePos(input.width, 'Trace width');
  if (typeof w === 'string') errors.width = w;

  const th = parsePos(input.thickness, 'Trace thickness');
  if (typeof th === 'string') errors.thickness = th;

  const dt = parseNonNeg(input.deltaT, 'Temperature rise');
  if (typeof dt === 'string') errors.deltaT = dt;

  const amb = input.ambient.trim();
  if (amb === '') {
    errors.ambient = 'Ambient temperature is required.';
  } else {
    const a = Number(amb);
    if (!Number.isFinite(a)) {
      errors.ambient = 'Ambient temperature must be a finite number.';
    } else if (a < -273.15) {
      errors.ambient = 'Ambient temperature is below absolute zero.';
    }
  }

  const lengthRaw = input.length.trim();
  if (lengthRaw !== '') {
    const L = Number(lengthRaw);
    if (!Number.isFinite(L) || L <= 0) {
      errors.length = 'Trace length must be greater than zero when provided.';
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

  return errors;
}

export function evaluatePcbTraceCurrent(input: PcbTraceCurrentInput): {
  errors: PtcFieldErrors;
  result: PcbTraceCurrentResult | null;
} {
  const errors = validatePcbTraceInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const converted = convertPcbTraceCurrent(input);
  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
