import { convertRamLatency } from './calculation';
import type {
  RamLatencyInput,
  RamLatencyResult,
  RlFieldErrors,
} from './types';

function parsePos(raw: string, label: string): number | string {
  const t = raw.trim();
  if (t === '') return `${label} is required.`;
  const n = Number(t);
  if (!Number.isFinite(n)) return `${label} must be a finite number.`;
  if (!(n > 0)) return `${label} must be greater than zero.`;
  return n;
}

function parseOptionalNonNeg(
  raw: string,
  label: string
): true | string {
  const t = raw.trim();
  if (t === '') return true;
  const n = Number(t);
  if (!Number.isFinite(n)) return `${label} must be a finite number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return true;
}

export function validateRAMInputs(input: RamLatencyInput): RlFieldErrors {
  const errors: RlFieldErrors = {};

  const f = parsePos(input.frequency, 'Memory frequency');
  if (typeof f === 'string') errors.frequency = f;

  const cl = parsePos(input.casLatency, 'CAS latency');
  if (typeof cl === 'string') errors.casLatency = cl;

  const trcd = parseOptionalNonNeg(input.tRCD, 'tRCD');
  if (trcd !== true) errors.tRCD = trcd;
  const trp = parseOptionalNonNeg(input.tRP, 'tRP');
  if (trp !== true) errors.tRP = trp;
  const tras = parseOptionalNonNeg(input.tRAS, 'tRAS');
  if (tras !== true) errors.tRAS = tras;

  return errors;
}

export function evaluateRamLatency(input: RamLatencyInput): {
  errors: RlFieldErrors;
  result: RamLatencyResult | null;
} {
  const errors = validateRAMInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const converted = convertRamLatency(input);
  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
