import { calculateBed, fromGy, toGy } from './calculation';
import type {
  BedFieldErrors,
  BedInput,
  BedResult,
  DoseUnit,
} from './types';

export interface BedValidation {
  isValid: boolean;
  errors: BedFieldErrors;
  result: BedResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function formatMeasure(value: number, digits = 4): string {
  const t = Number(value.toFixed(digits));
  return String(t);
}

export function convertDoseDisplay(
  raw: string,
  from: DoseUnit,
  to: DoseUnit,
): string {
  if (from === to) return raw;
  const parsed = parseNumber(raw);
  if (parsed.value === null) return raw;
  return formatMeasure(fromGy(toGy(parsed.value, from), to));
}

export function validateBedInput(input: BedInput): BedValidation {
  const errors: BedFieldErrors = {};
  const alphaBeta = parseNumber(input.alphaBeta);
  const fraction = parseNumber(input.dosePerFraction);
  const total = parseNumber(input.totalDose);
  const g = parseNumber(input.doseRateFactor);

  const dosesBlank = fraction.blank && total.blank;
  if (dosesBlank && (alphaBeta.blank || alphaBeta.value === 10)) {
    if (input.duration === 'long' && !g.blank) {
      // fall through to validate g alone
    } else if (alphaBeta.blank || (!alphaBeta.invalid && alphaBeta.value === 10)) {
      return { isValid: false, errors: {}, result: null };
    }
  }

  if (
    alphaBeta.blank ||
    alphaBeta.invalid ||
    alphaBeta.value === null ||
    !(alphaBeta.value > 0)
  ) {
    errors.alphaBeta = 'Enter a positive α/β ratio (Gy).';
  }
  if (
    fraction.blank ||
    fraction.invalid ||
    fraction.value === null ||
    !(fraction.value > 0)
  ) {
    errors.dosePerFraction = 'Enter a positive dose per fraction.';
  }
  if (
    total.blank ||
    total.invalid ||
    total.value === null ||
    !(total.value > 0)
  ) {
    errors.totalDose = 'Enter a positive total dose.';
  }

  let doseRateFactor: number | null = null;
  if (input.duration === 'long') {
    if (g.blank || g.invalid || g.value === null) {
      errors.doseRateFactor =
        'Enter dose-rate factor g (0 < g ≤ 1) for longer irradiation.';
    } else if (!(g.value > 0) || g.value > 1) {
      errors.doseRateFactor = 'Dose-rate factor g must be greater than 0 and at most 1.';
    } else {
      doseRateFactor = g.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateBed({
    duration: input.duration,
    alphaBeta: alphaBeta.value!,
    dosePerFraction: fraction.value!,
    dosePerFractionUnit: input.dosePerFractionUnit,
    totalDose: total.value!,
    totalDoseUnit: input.totalDoseUnit,
    doseRateFactor,
    resultUnit: input.resultUnit,
  });

  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute BED / EQD2.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}
