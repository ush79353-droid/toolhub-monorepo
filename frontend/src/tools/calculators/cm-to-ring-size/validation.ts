import { buildResultFromDiameterMm, cmToMm } from './calculation';
import type {
  CmToRingSizeFieldErrors,
  CmToRingSizeInput,
  CmToRingSizeResult,
} from './types';

const MIN_DIA_MM = 10;
const MAX_DIA_MM = 30;

function parsePositive(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; message: string } {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) {
    return { ok: false, message: `Enter ${label}.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, message: `${label} must be a number.` };
  }
  if (value <= 0) {
    return { ok: false, message: `${label} must be greater than zero.` };
  }
  if (value > 50) {
    return { ok: false, message: `${label} is unrealistically large for cm.` };
  }
  return { ok: true, value };
}

export function evaluateCmToRingSize(input: CmToRingSizeInput): {
  errors: CmToRingSizeFieldErrors;
  result: CmToRingSizeResult | null;
} {
  const errors: CmToRingSizeFieldErrors = {};

  const useCirc =
    input.activeField === 'circumferenceCm' ||
    (!input.activeField && input.circumferenceCm.trim() !== '');

  if (useCirc && input.circumferenceCm.trim()) {
    const parsed = parsePositive(
      input.circumferenceCm,
      'inside circumference (cm)'
    );
    if (!parsed.ok) {
      errors.circumferenceCm = parsed.message;
      return { errors, result: null };
    }
    const diameterMm = cmToMm(parsed.value) / Math.PI;
    if (diameterMm < MIN_DIA_MM || diameterMm > MAX_DIA_MM) {
      errors.circumferenceCm = `Implies diameter outside ~${MIN_DIA_MM}–${MAX_DIA_MM} mm chart range.`;
      return { errors, result: null };
    }
    const result = buildResultFromDiameterMm(diameterMm);
    if (!result) {
      return {
        errors: { form: 'Measurement is outside the supported chart range.' },
        result: null,
      };
    }
    return { errors, result };
  }

  if (input.diameterCm.trim()) {
    const parsed = parsePositive(input.diameterCm, 'inside diameter (cm)');
    if (!parsed.ok) {
      errors.diameterCm = parsed.message;
      return { errors, result: null };
    }
    const diameterMm = cmToMm(parsed.value);
    if (diameterMm < MIN_DIA_MM || diameterMm > MAX_DIA_MM) {
      errors.diameterCm = `Inside diameter must be about ${MIN_DIA_MM / 10}–${MAX_DIA_MM / 10} cm for chart matching.`;
      return { errors, result: null };
    }
    const result = buildResultFromDiameterMm(diameterMm);
    if (!result) {
      return {
        errors: { form: 'Measurement is outside the supported chart range.' },
        result: null,
      };
    }
    return { errors, result };
  }

  return { errors, result: null };
}
