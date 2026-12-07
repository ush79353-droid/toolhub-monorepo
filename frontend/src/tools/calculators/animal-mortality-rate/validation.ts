import { calculateAnimalMortalityRate } from './calculation';
import type {
  AnimalMortalityRateFieldErrors,
  AnimalMortalityRateInput,
  AnimalMortalityRateResult,
} from './types';

export interface AnimalMortalityRateValidation {
  isValid: boolean;
  errors: AnimalMortalityRateFieldErrors;
  result: AnimalMortalityRateResult | null;
}

function parseIntCount(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (!/^\d+$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateAnimalMortalityRateInput(
  input: AnimalMortalityRateInput,
): AnimalMortalityRateValidation {
  const opening = parseIntCount(input.openingStock);
  const newborns = parseIntCount(input.newborns);
  const sold = parseIntCount(input.animalsSold);
  const closing = parseIntCount(input.closingStock);
  const cases = parseIntCount(input.diseaseCases);
  const dDeaths = parseIntCount(input.diseaseDeaths);

  const coreBlank =
    opening.blank || newborns.blank || sold.blank || closing.blank;
  if (coreBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: AnimalMortalityRateFieldErrors = {};
  if (opening.invalid || opening.value === null) {
    errors.openingStock = 'Enter a non-negative whole number.';
  }
  if (newborns.invalid || newborns.value === null) {
    errors.newborns = 'Enter a non-negative whole number.';
  }
  if (sold.invalid || sold.value === null) {
    errors.animalsSold = 'Enter a non-negative whole number.';
  }
  if (closing.invalid || closing.value === null) {
    errors.closingStock = 'Enter a non-negative whole number.';
  }

  let diseaseCases: number | null = null;
  let diseaseDeaths: number | null = null;
  const diseasePartial = cases.blank !== dDeaths.blank;
  if (diseasePartial) {
    if (cases.blank) errors.diseaseCases = 'Enter disease cases.';
    if (dDeaths.blank) errors.diseaseDeaths = 'Enter deaths from disease.';
  } else if (!cases.blank && !dDeaths.blank) {
    if (cases.invalid || cases.value === null) {
      errors.diseaseCases = 'Enter a non-negative whole number.';
    } else {
      diseaseCases = cases.value;
    }
    if (dDeaths.invalid || dDeaths.value === null) {
      errors.diseaseDeaths = 'Enter a non-negative whole number.';
    } else {
      diseaseDeaths = dDeaths.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAnimalMortalityRate({
      openingStock: opening.value!,
      newborns: newborns.value!,
      animalsSold: sold.value!,
      closingStock: closing.value!,
      diseaseCases,
      diseaseDeaths,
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
