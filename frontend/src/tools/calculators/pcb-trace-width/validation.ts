import { convertPcbTraceWidth } from './calculation';
import type {
  PcbTraceWidthInput,
  PcbTraceWidthResult,
  PtwFieldErrors,
} from './types';

function parsePos(raw: string, label: string): number | string {
  const t = raw.trim();
  if (t === '') return `${label} is required.`;
  const n = Number(t);
  if (!Number.isFinite(n)) return `${label} must be a finite number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return n;
}

export function validatePCBTraceWidthInputs(
  input: PcbTraceWidthInput
): PtwFieldErrors {
  const errors: PtwFieldErrors = {};

  const cur = parsePos(input.current, 'Maximum current');
  if (typeof cur === 'string') errors.current = cur;

  const th = parsePos(input.thickness, 'Trace thickness');
  if (typeof th === 'string') errors.thickness = th;

  const dt = parsePos(input.deltaT, 'Temperature rise');
  if (typeof dt === 'string') errors.deltaT = dt;

  const amb = input.ambient.trim();
  if (amb === '') {
    errors.ambient = 'Ambient temperature is required.';
  } else {
    const a = Number(amb);
    if (!Number.isFinite(a)) {
      errors.ambient = 'Ambient temperature must be a finite number.';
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

  const t0Raw = input.t0.trim();
  if (t0Raw === '') {
    errors.t0 = 'Reference temperature is required.';
  } else {
    const t0 = Number(t0Raw);
    if (!Number.isFinite(t0)) {
      errors.t0 = 'Reference temperature must be a finite number.';
    }
  }

  return errors;
}

export function evaluatePcbTraceWidth(input: PcbTraceWidthInput): {
  errors: PtwFieldErrors;
  result: PcbTraceWidthResult | null;
} {
  const errors = validatePCBTraceWidthInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const converted = convertPcbTraceWidth(input);
  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
