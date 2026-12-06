import { calculateBoilerSize } from './calculation';
import type {
  BoilerSizeFieldErrors,
  BoilerSizeInput,
  BoilerSizeResult,
  BoilerType,
  PropertyAge,
} from './types';

export interface BoilerSizeValidation {
  isValid: boolean;
  errors: BoilerSizeFieldErrors;
  result: BoilerSizeResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateBoilerSizeInput(
  input: BoilerSizeInput,
): BoilerSizeValidation {
  const beds = parseNumber(input.bedrooms);
  const baths = parseNumber(input.bathrooms);

  if (
    input.boilerType === '' &&
    input.propertyAge === '' &&
    beds.blank &&
    baths.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BoilerSizeFieldErrors = {};
  if (!input.boilerType) {
    errors.boilerType = 'Select a boiler type.';
  }
  if (!input.propertyAge) {
    errors.propertyAge = 'Select the age / insulation of the property.';
  }
  if (
    beds.blank ||
    beds.invalid ||
    beds.value === null ||
    beds.value < 0 ||
    !Number.isInteger(beds.value)
  ) {
    errors.bedrooms = 'Enter a whole number of bedrooms (0 or more).';
  }
  if (input.boilerType === 'combi') {
    if (
      baths.blank ||
      baths.invalid ||
      baths.value === null ||
      baths.value < 0 ||
      !Number.isInteger(baths.value)
    ) {
      errors.bathrooms = 'Enter a whole number of bathrooms (0 or more).';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBoilerSize({
      boilerType: input.boilerType as BoilerType,
      propertyAge: input.propertyAge as PropertyAge,
      bedrooms: beds.value!,
      bathrooms: input.boilerType === 'combi' ? baths.value! : 0,
    });
    return { isValid: true, errors: {}, result };
  } catch {
    return {
      isValid: false,
      errors: { form: 'Could not estimate boiler size.' },
      result: null,
    };
  }
}
