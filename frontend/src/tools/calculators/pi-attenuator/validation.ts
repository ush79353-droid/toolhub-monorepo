import { convertPiAttenuator } from './calculation';
import type {
  PiaFieldErrors,
  PiAttenuatorInput,
  PiAttenuatorResult,
} from './types';

function parsePos(raw: string, label: string): number | string {
  const t = raw.trim();
  if (t === '') return `${label} is required.`;
  const n = Number(t);
  if (!Number.isFinite(n)) return `${label} must be a finite number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return n;
}

export function validatePiAttenuatorInputs(
  input: PiAttenuatorInput
): PiaFieldErrors {
  const errors: PiaFieldErrors = {};

  const att = parsePos(input.attenuationDb, 'Attenuation');
  if (typeof att === 'string') errors.attenuationDb = att;

  if (input.mode === 'equal') {
    const z0 = parsePos(input.z0, 'Characteristic impedance');
    if (typeof z0 === 'string') errors.z0 = z0;
  } else {
    const zs = parsePos(input.sourceZ, 'Source impedance');
    if (typeof zs === 'string') errors.sourceZ = zs;
    const zl = parsePos(input.loadZ, 'Load impedance');
    if (typeof zl === 'string') errors.loadZ = zl;
  }

  return errors;
}

export function evaluatePiAttenuator(input: PiAttenuatorInput): {
  errors: PiaFieldErrors;
  result: PiAttenuatorResult | null;
} {
  const errors = validatePiAttenuatorInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const converted = convertPiAttenuator(input);
  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
