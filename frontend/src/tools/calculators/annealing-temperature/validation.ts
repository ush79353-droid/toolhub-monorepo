import { calculateAnnealingTemperature } from './calculation';
import type {
  AnnealingTemperatureFieldErrors,
  AnnealingTemperatureInput,
  AnnealingTemperatureResult,
} from './types';

export interface AnnealingTemperatureValidation {
  isValid: boolean;
  errors: AnnealingTemperatureFieldErrors;
  result: AnnealingTemperatureResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateAnnealingTemperatureInput(
  input: AnnealingTemperatureInput,
): AnnealingTemperatureValidation {
  const primer = parseNum(input.primerTmC);
  const target = parseNum(input.targetTmC);
  if (primer.blank || target.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: AnnealingTemperatureFieldErrors = {};
  if (primer.invalid || primer.value === null || !(primer.value > 0)) {
    errors.primerTmC = 'Enter a positive primer melting temperature (°C).';
  }
  if (target.invalid || target.value === null || !(target.value > 0)) {
    errors.targetTmC = 'Enter a positive target melting temperature (°C).';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAnnealingTemperature({
      primerTmC: primer.value!,
      targetTmC: target.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
