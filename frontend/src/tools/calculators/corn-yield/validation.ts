import { calculateCornYield } from './calculation';
import type {
  CornYieldFieldErrors,
  CornYieldInput,
  CornYieldResult,
} from './types';

export interface CornYieldValidation {
  isValid: boolean;
  errors: CornYieldFieldErrors;
  result: CornYieldResult | null;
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

export function validateCornYieldInput(
  input: CornYieldInput,
): CornYieldValidation {
  const kpe = parseNum(input.kernelsPerEar);
  const ears = parseNum(input.earsInSample);
  const field = parseNum(input.fieldAcres);
  const price = parseNum(input.pricePerBushel);

  if (kpe.blank || ears.blank || field.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CornYieldFieldErrors = {};
  if (kpe.invalid || kpe.value === null || !(kpe.value > 0)) {
    errors.kernelsPerEar = 'Enter a positive kernels-per-ear count.';
  }
  if (ears.invalid || ears.value === null || !(ears.value > 0)) {
    errors.earsInSample = 'Enter a positive ear count for the sample.';
  }
  if (field.invalid || field.value === null || !(field.value > 0)) {
    errors.fieldAcres = 'Enter a positive field size (acres).';
  }
  if (
    !price.blank &&
    (price.invalid || price.value === null || !Number.isFinite(price.value))
  ) {
    errors.pricePerBushel = 'Enter a finite price per bushel.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCornYield({
      kernelsPerEar: kpe.value!,
      earsInSample: ears.value!,
      fieldAcres: field.value!,
      kernelSize: input.kernelSize,
      pricePerBushel: price.blank ? null : price.value,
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
