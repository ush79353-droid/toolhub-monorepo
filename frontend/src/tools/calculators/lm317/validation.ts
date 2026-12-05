import {
  convertLm317,
  normalizeResistance,
} from './calculation';
import type {
  Lm317Input,
  Lm317Result,
  LmFieldErrors,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function evaluateLm317(input: Lm317Input): {
  errors: LmFieldErrors;
  result: Lm317Result | null;
} {
  const errors: LmFieldErrors = {};

  const vref = parseNum(input.vref);
  const iadjUa = parseNum(input.iadjUa);
  const r1 = parseNum(input.r1);
  const r2 = parseNum(input.r2);
  const vTarget = parseNum(input.vTarget);
  const vinRaw = input.vin.trim();
  const vin = vinRaw === '' ? null : parseNum(input.vin);

  if (vref === null || !(vref > 0)) {
    errors.vref = 'Enter a positive reference voltage (typical 1.25 V).';
  }
  if (iadjUa === null || !(iadjUa >= 0)) {
    errors.iadjUa = 'Enter Iadj in µA (0 or positive; typical 50).';
  }
  if (vinRaw !== '' && (vin === null || !(vin > 0))) {
    errors.vin = 'Input voltage must be a positive number when provided.';
  }

  if (input.mode === 'vout') {
    if (input.r1.trim() === '' && input.r2.trim() === '') {
      return { errors, result: null };
    }
    if (r1 === null || !(r1 > 0)) {
      errors.r1 = 'R1 must be a positive number.';
    }
    if (r2 === null || !(r2 >= 0)) {
      errors.r2 = 'R2 must be zero or a positive number.';
    }
  } else if (input.mode === 'r2') {
    if (input.r1.trim() === '' || input.vTarget.trim() === '') {
      if (input.r1.trim() === '' && input.vTarget.trim() === '') {
        return { errors, result: null };
      }
    }
    if (r1 === null || !(r1 > 0)) {
      errors.r1 = 'R1 must be a positive number.';
    }
    if (vTarget === null || !(vTarget > 0)) {
      errors.vTarget = 'Enter a positive target output voltage.';
    }
  } else {
    if (input.r2.trim() === '' || input.vTarget.trim() === '') {
      if (input.r2.trim() === '' && input.vTarget.trim() === '') {
        return { errors, result: null };
      }
    }
    if (r2 === null || !(r2 >= 0)) {
      errors.r2 = 'R2 must be zero or a positive number.';
    }
    if (vTarget === null || !(vTarget > 0)) {
      errors.vTarget = 'Enter a positive target output voltage.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const r1Ohm =
    r1 != null ? normalizeResistance(r1, input.r1Unit) : 0;
  const r2Ohm =
    r2 != null ? normalizeResistance(r2, input.r2Unit) : 0;

  const converted = convertLm317({
    mode: input.mode,
    equation: input.equation,
    r1Ohm,
    r2Ohm,
    vTarget: vTarget ?? 0,
    vin,
    vref: vref!,
    iadjA: (iadjUa! * 1e-6),
  });

  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
