import {
  buildResultFromDiameterMm,
  circumferenceToDiameter,
  convertLengthToMm,
  resultFromKnownSize,
} from './calculation';
import type {
  MmToRingSizeFieldErrors,
  MmToRingSizeInput,
  MmToRingSizeResult,
} from './types';

const MIN_DIA_MM = 10;
const MAX_DIA_MM = 30;

function parsePositive(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; message: string } {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) {
    return { ok: false, message: `Please enter a valid ${label}.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, message: `${label} must be a number.` };
  }
  if (value <= 0) {
    return { ok: false, message: 'Measurement must be greater than zero.' };
  }
  return { ok: true, value };
}

export function evaluateMmToRingSize(input: MmToRingSizeInput): {
  errors: MmToRingSizeFieldErrors;
  result: MmToRingSizeResult | null;
} {
  const errors: MmToRingSizeFieldErrors = {};

  if (input.activeField === 'size' && input.ringSize.trim()) {
    const fromSize = resultFromKnownSize(input.convertFrom, input.ringSize);
    if (!fromSize) {
      errors.ringSize = 'Select a valid ring size for this system.';
      return { errors, result: null };
    }
    return { errors, result: fromSize };
  }

  const useCirc =
    input.activeField === 'circumference' ||
    (!input.activeField &&
      input.circumference.trim() !== '' &&
      !input.diameter.trim());

  if (useCirc && input.circumference.trim()) {
    const parsed = parsePositive(
      input.circumference,
      'inside circumference'
    );
    if (!parsed.ok) {
      errors.circumference = parsed.message;
      return { errors, result: null };
    }
    const circMm = convertLengthToMm(parsed.value, input.circumferenceUnit);
    const diameterMm = circumferenceToDiameter(circMm);
    if (diameterMm < MIN_DIA_MM || diameterMm > MAX_DIA_MM) {
      errors.circumference = `Implies diameter outside ~${MIN_DIA_MM}–${MAX_DIA_MM} mm chart range.`;
      return { errors, result: null };
    }
    const result = buildResultFromDiameterMm(diameterMm);
    if (!result) {
      return {
        errors: { form: 'No matching standard ring size was found.' },
        result: null,
      };
    }
    return { errors, result };
  }

  if (input.diameter.trim()) {
    const parsed = parsePositive(input.diameter, 'inside diameter');
    if (!parsed.ok) {
      errors.diameter = parsed.message;
      return { errors, result: null };
    }
    const diameterMm = convertLengthToMm(parsed.value, input.diameterUnit);
    if (diameterMm < MIN_DIA_MM || diameterMm > MAX_DIA_MM) {
      errors.diameter = `Inside diameter must be about ${MIN_DIA_MM}–${MAX_DIA_MM} mm for chart matching.`;
      return { errors, result: null };
    }
    const result = buildResultFromDiameterMm(diameterMm);
    if (!result) {
      return {
        errors: { form: 'No matching standard ring size was found.' },
        result: null,
      };
    }
    return { errors, result };
  }

  return { errors, result: null };
}
