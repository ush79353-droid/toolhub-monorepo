import {
  calculatePediatricDose,
  massToMg,
  weightFromKg,
  weightToKg,
} from './calculation';
import type {
  PediatricDoseFieldErrors,
  PediatricDoseInput,
  PediatricDoseResult,
  WeightUnit,
} from './types';

export interface PediatricDoseValidation {
  isValid: boolean;
  errors: PediatricDoseFieldErrors;
  result: PediatricDoseResult | null;
}

const WEIGHT_KG_MIN = 0.5;
const WEIGHT_KG_MAX = 200;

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
  return String(Number(value.toFixed(digits)));
}

export function convertWeightDisplay(
  raw: string,
  from: WeightUnit,
  to: WeightUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(weightFromKg(weightToKg(p.value, from), to));
}

function anyTouched(input: PediatricDoseInput): boolean {
  return (
    input.doseAmount.trim() !== '' ||
    input.weight.trim() !== '' ||
    input.concentrationMass.trim() !== '' ||
    (input.concentrationVolume.trim() !== '' &&
      input.concentrationVolume.trim() !== '1')
  );
}

export function validatePediatricDoseInput(
  input: PediatricDoseInput,
): PediatricDoseValidation {
  if (!anyTouched(input)) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PediatricDoseFieldErrors = {};
  const dose = parseNumber(input.doseAmount);
  const weight = parseNumber(input.weight);
  const mass = parseNumber(input.concentrationMass);
  const vol = parseNumber(input.concentrationVolume);

  if (dose.blank || dose.invalid || dose.value === null || !(dose.value > 0)) {
    errors.doseAmount = 'Enter a positive prescribed dose amount.';
  }

  const needsWeight =
    input.doseBasis === 'perKgDay' || input.doseBasis === 'perKgDose';
  if (needsWeight) {
    if (
      weight.blank ||
      weight.invalid ||
      weight.value === null ||
      !(weight.value > 0)
    ) {
      errors.weight = 'Enter the child\'s weight.';
    } else {
      const kg = weightToKg(weight.value, input.weightUnit);
      if (kg < WEIGHT_KG_MIN || kg > WEIGHT_KG_MAX) {
        errors.weight = `Weight must be between ${WEIGHT_KG_MIN} and ${WEIGHT_KG_MAX} kg (after conversion).`;
      }
    }
  }

  if (mass.blank || mass.invalid || mass.value === null || !(mass.value > 0)) {
    errors.concentrationMass = 'Enter the labeled drug mass in the volume.';
  }
  if (vol.blank || vol.invalid || vol.value === null || !(vol.value > 0)) {
    errors.concentrationVolume = 'Enter a positive concentration volume (mL).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const doseMg = massToMg(dose.value!, input.doseMassUnit);
  const weightKg = needsWeight
    ? weightToKg(weight.value!, input.weightUnit)
    : 1;
  const concentrationMgPerMl =
    massToMg(mass.value!, input.concentrationMassUnit) / vol.value!;

  const result = calculatePediatricDose({
    doseMg,
    basis: input.doseBasis,
    weightKg,
    frequency: input.frequency,
    concentrationMgPerMl,
    doseMassUnit: input.doseMassUnit,
  });

  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute liquid dose volume.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}
