import {
  buildResult,
  diameterMmFromField,
  resultFromKnownSize,
} from './calculation';
import type {
  CmToMmRingSizeFieldErrors,
  CmToMmRingSizeInput,
  CmToMmRingSizeResult,
  MeasurementField,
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
  if (value > 500) {
    return { ok: false, message: `${label} is unrealistically large.` };
  }
  return { ok: true, value };
}

export function evaluateCmToMmRingSize(input: CmToMmRingSizeInput): {
  errors: CmToMmRingSizeFieldErrors;
  result: CmToMmRingSizeResult | null;
} {
  const errors: CmToMmRingSizeFieldErrors = {};

  // Size-driven path
  if (input.lastEdited === 'size' && input.ringSize.trim()) {
    const fromSize = resultFromKnownSize(input.convertFrom, input.ringSize);
    if (!fromSize) {
      errors.ringSize = 'Select a valid ring size for this system.';
      return { errors, result: null };
    }
    return { errors, result: fromSize };
  }

  const field: MeasurementField | null =
    input.lastEdited && input.lastEdited !== 'size'
      ? input.lastEdited
      : input.diameterMm.trim()
        ? 'diameterMm'
        : input.diameterCm.trim()
          ? 'diameterCm'
          : input.circumferenceMm.trim()
            ? 'circumferenceMm'
            : input.circumferenceCm.trim()
              ? 'circumferenceCm'
              : null;

  if (!field) {
    return { errors, result: null };
  }

  const labels: Record<MeasurementField, string> = {
    diameterCm: 'inside diameter (cm)',
    diameterMm: 'inside diameter (mm)',
    circumferenceCm: 'inside circumference (cm)',
    circumferenceMm: 'inside circumference (mm)',
  };

  const parsed = parsePositive(input[field], labels[field]);
  if (!parsed.ok) {
    errors[field] = parsed.message;
    return { errors, result: null };
  }

  const diameterMm = diameterMmFromField(field, parsed.value);
  if (diameterMm < MIN_DIA_MM || diameterMm > MAX_DIA_MM) {
    errors[field] = `Inside diameter must be about ${MIN_DIA_MM}–${MAX_DIA_MM} mm for chart matching.`;
    return { errors, result: null };
  }

  const result = buildResult(diameterMm);
  if (!result) {
    return {
      errors: {
        form: 'Measurement is outside the supported ring-size chart range.',
      },
      result: null,
    };
  }
  return { errors, result };
}
