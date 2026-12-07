import { calculateConcreteDrivewayCost } from './calculation';
import type {
  ConcreteDrivewayCostFieldErrors,
  ConcreteDrivewayCostInput,
  ConcreteDrivewayCostResult,
} from './types';

export interface ConcreteDrivewayCostValidation {
  isValid: boolean;
  errors: ConcreteDrivewayCostFieldErrors;
  result: ConcreteDrivewayCostResult | null;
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

export function validateConcreteDrivewayCostInput(
  input: ConcreteDrivewayCostInput,
): ConcreteDrivewayCostValidation {
  if (
    input.lengthM.trim() === '' &&
    input.widthM.trim() === '' &&
    input.depthCm.trim() === ''
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ConcreteDrivewayCostFieldErrors = {};
  const pos = (
    key: keyof ConcreteDrivewayCostInput,
    raw: string,
    label: string,
  ): number | null => {
    const p = parseNum(raw);
    if (p.blank || p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return p.value;
  };

  const nonNeg = (
    key: keyof ConcreteDrivewayCostInput,
    raw: string,
    label: string,
  ): number | null => {
    const p = parseNum(raw);
    if (p.blank || p.invalid || p.value === null || p.value < 0) {
      errors[key] = `Enter a non-negative ${label}.`;
      return null;
    }
    return p.value;
  };

  const lengthM = pos('lengthM', input.lengthM, 'length');
  const widthM = pos('widthM', input.widthM, 'width');
  const depthCm = pos('depthCm', input.depthCm, 'depth');
  const gravelDepthCm = nonNeg(
    'gravelDepthCm',
    input.gravelDepthCm,
    'gravel depth',
  );
  const edgeRebarSpacingCm = nonNeg(
    'edgeRebarSpacingCm',
    input.edgeRebarSpacingCm,
    'edge spacing',
  );
  const rebarSpacingCm = pos(
    'rebarSpacingCm',
    input.rebarSpacingCm,
    'rebar spacing',
  );
  const singleRebarLengthM = pos(
    'singleRebarLengthM',
    input.singleRebarLengthM,
    'rebar length',
  );

  const optPrice = (
    key: keyof ConcreteDrivewayCostInput,
    raw: string,
  ): number | undefined => {
    const p = parseNum(raw);
    if (p.blank) return undefined;
    if (p.invalid || p.value === null || p.value < 0) {
      errors[key] = 'Enter a non-negative price.';
      return undefined;
    }
    return p.value;
  };

  const priceConcretePkrM3 = optPrice(
    'priceConcretePkrM3',
    input.priceConcretePkrM3,
  );
  const priceGravelPkrM3 = optPrice(
    'priceGravelPkrM3',
    input.priceGravelPkrM3,
  );
  const priceRebarPkrM = optPrice('priceRebarPkrM', input.priceRebarPkrM);
  const priceFormsPkrM = optPrice('priceFormsPkrM', input.priceFormsPkrM);

  if (
    Object.keys(errors).length > 0 ||
    lengthM === null ||
    widthM === null ||
    depthCm === null ||
    gravelDepthCm === null ||
    edgeRebarSpacingCm === null ||
    rebarSpacingCm === null ||
    singleRebarLengthM === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateConcreteDrivewayCost({
      lengthM,
      widthM,
      depthM: depthCm / 100,
      gravelDepthM: gravelDepthCm / 100,
      edgeRebarSpacingM: edgeRebarSpacingCm / 100,
      rebarSpacingM: rebarSpacingCm / 100,
      singleRebarLengthM,
      priceConcretePkrM3,
      priceGravelPkrM3,
      priceRebarPkrM,
      priceFormsPkrM,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate driveway materials.',
      },
      result: null,
    };
  }
}
