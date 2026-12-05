import { convertOpAmpGain, normalizeResistance } from './calculation';
import type {
  OaFieldErrors,
  OpAmpGainInput,
  OpAmpGainResult,
} from './types';

function parsePositive(raw: string, label: string): number | string {
  const t = raw.trim();
  if (t === '') return `${label} is required.`;
  const n = Number(t);
  if (!Number.isFinite(n)) return `${label} must be a number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return n;
}

export function validateResistanceInputs(input: OpAmpGainInput): OaFieldErrors {
  const errors: OaFieldErrors = {};
  const rin = parsePositive(input.rin, 'Input resistance (Rin)');
  if (typeof rin === 'string') errors.rin = rin;
  const rf = parsePositive(input.rf, 'Feedback resistance (Rf)');
  if (typeof rf === 'string') errors.rf = rf;
  return errors;
}

export function evaluateOpAmpGain(input: OpAmpGainInput): {
  errors: OaFieldErrors;
  result: OpAmpGainResult | null;
} {
  const errors = validateResistanceInputs(input);
  if (errors.rin || errors.rf) {
    return { errors, result: null };
  }

  const rinVal = Number(input.rin.trim());
  const rfVal = Number(input.rf.trim());
  const rinOhm = normalizeResistance(rinVal, input.rinUnit);
  const rfOhm = normalizeResistance(rfVal, input.rfUnit);

  return {
    errors,
    result: convertOpAmpGain(input.type, rinOhm, rfOhm),
  };
}
