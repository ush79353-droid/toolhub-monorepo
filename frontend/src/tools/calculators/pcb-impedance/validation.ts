import { convertPcbImpedance } from './calculation';
import type {
  PcbConductor,
  PcbFieldErrors,
  PcbImpedanceInput,
  PcbImpedanceResult,
} from './types';

function parseNonNeg(raw: string, label: string): number | string {
  const t = raw.trim();
  if (t === '') return `${label} is required.`;
  const n = Number(t);
  if (!Number.isFinite(n)) return `${label} must be a finite number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return n;
}

function parsePos(raw: string, label: string): number | string {
  const r = parseNonNeg(raw, label);
  if (typeof r === 'string') return r;
  if (r <= 0) return `${label} must be greater than zero.`;
  return r;
}

export function fieldsForConductor(c: PcbConductor): {
  needW: boolean;
  needS: boolean;
  needH2: boolean;
  tLabel: string;
} {
  switch (c) {
    case 'wire-microstrip':
      return {
        needW: false,
        needS: false,
        needH2: false,
        tLabel: 'Wire diameter (T)',
      };
    case 'edge-coupled-microstrip':
    case 'edge-coupled-stripline':
    case 'broadside-coupled-stripline':
      return {
        needW: true,
        needS: true,
        needH2: false,
        tLabel: 'Thickness (T)',
      };
    case 'embedded-microstrip':
    case 'asymmetric-stripline':
      return {
        needW: true,
        needS: false,
        needH2: true,
        tLabel: 'Thickness (T)',
      };
    default:
      return {
        needW: true,
        needS: false,
        needH2: false,
        tLabel: 'Thickness (T)',
      };
  }
}

export function validatePcbInputs(input: PcbImpedanceInput): PcbFieldErrors {
  const errors: PcbFieldErrors = {};
  const f = fieldsForConductor(input.conductor);

  const t = f.needW
    ? parseNonNeg(input.t, f.tLabel)
    : parsePos(input.t, f.tLabel);
  if (typeof t === 'string') errors.t = t;

  if (f.needW) {
    const w = parsePos(input.w, 'Width (W)');
    if (typeof w === 'string') errors.w = w;
  }

  const hLabel =
    input.conductor === 'symmetric-stripline' ||
    input.conductor === 'edge-coupled-stripline' ||
    input.conductor === 'broadside-coupled-stripline'
      ? 'Half plane spacing (H)'
      : input.conductor === 'asymmetric-stripline'
        ? 'Top ground distance (H)'
        : input.conductor === 'wire-microstrip'
          ? 'Height to ground (H)'
          : 'Substrate height (H)';
  const h = parsePos(input.h, hLabel);
  if (typeof h === 'string') errors.h = h;

  if (f.needS) {
    const s = parsePos(input.s, 'Spacing (S)');
    if (typeof s === 'string') errors.s = s;
  }

  if (f.needH2) {
    const h2Label =
      input.conductor === 'asymmetric-stripline'
        ? 'Bottom ground distance (H2)'
        : 'Cover / upper dielectric (H2)';
    const h2 = parsePos(input.h2, h2Label);
    if (typeof h2 === 'string') errors.h2 = h2;
  }

  const er = parsePos(input.er, 'Dielectric constant (εr)');
  if (typeof er === 'string') errors.er = er;

  return errors;
}

export function evaluatePcbImpedance(input: PcbImpedanceInput): {
  errors: PcbFieldErrors;
  result: PcbImpedanceResult | null;
} {
  const errors = validatePcbInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const converted = convertPcbImpedance(input);
  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
