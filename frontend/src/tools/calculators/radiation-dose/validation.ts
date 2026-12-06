import { calculateRadiationDose } from './calculation';
import type {
  RadiationDoseFieldErrors,
  RadiationDoseInput,
  RadiationDoseResult,
} from './types';

export interface RadiationDoseValidation {
  isValid: boolean;
  errors: RadiationDoseFieldErrors;
  result: RadiationDoseResult | null;
}

function parseNonNeg(raw: string, label: string, errors: RadiationDoseFieldErrors, key: keyof RadiationDoseFieldErrors): number | null {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) {
    errors[key] = `${label} must be a non-negative number.`;
    return null;
  }
  return value;
}

export function validateRadiationDoseInput(
  input: RadiationDoseInput,
): RadiationDoseValidation {
  const errors: RadiationDoseFieldErrors = {};
  parseNonNeg(input.internalMrem, 'internal radiation', errors, 'internalMrem');
  parseNonNeg(input.cosmicMrem, 'cosmic radiation', errors, 'cosmicMrem');
  parseNonNeg(input.terrestrialMrem, 'terrestrial radiation', errors, 'terrestrialMrem');
  parseNonNeg(input.cigarettesPerDay, 'cigarettes/day', errors, 'cigarettesPerDay');
  parseNonNeg(input.workerMrem, 'worker dose', errors, 'workerMrem');
  parseNonNeg(input.travelDistance, 'travel distance', errors, 'travelDistance');
  parseNonNeg(input.xrayCount, 'X-ray count', errors, 'xrayCount');
  parseNonNeg(input.ctAbdomenCount, 'CT abdomen count', errors, 'ctAbdomenCount');
  parseNonNeg(input.ctChestCount, 'CT chest count', errors, 'ctChestCount');
  parseNonNeg(input.ctHeadCount, 'CT head count', errors, 'ctHeadCount');
  parseNonNeg(input.mammogramCount, 'mammogram count', errors, 'mammogramCount');

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateRadiationDose(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute annual dose.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}
