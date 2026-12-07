import { calculateCubicYard } from './calculation';
import type {
  CubicYardFieldErrors,
  CubicYardInput,
  CubicYardResult,
} from './types';

export interface CubicYardValidation {
  isValid: boolean;
  errors: CubicYardFieldErrors;
  result: CubicYardResult | null;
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

export function validateCubicYardInput(
  input: CubicYardInput,
): CubicYardValidation {
  const anyDim =
    input.lengthFt.trim() !== '' ||
    input.widthFt.trim() !== '' ||
    input.heightFt.trim() !== '' ||
    input.radiusFt.trim() !== '';
  if (!anyDim) return { isValid: false, errors: {}, result: null };

  const errors: CubicYardFieldErrors = {};
  const optPos = (
    key: keyof CubicYardInput,
    raw: string,
    label: string,
    required: boolean,
  ): number | undefined => {
    const p = parseNum(raw);
    if (p.blank) {
      if (required) errors[key] = `Enter a positive ${label}.`;
      return undefined;
    }
    if (p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return undefined;
    }
    return p.value;
  };

  const shape = input.shape;
  const needsL = ['box', 'cube', 'pyramid', 'rectangular_tube'].includes(shape);
  const needsW = ['box', 'pyramid', 'rectangular_tube'].includes(shape);
  const needsH = [
    'box',
    'cylinder',
    'cone',
    'pyramid',
    'rectangular_tube',
    'hollow_cylinder',
  ].includes(shape);
  const needsR = ['cylinder', 'cone', 'hemisphere', 'hollow_cylinder'].includes(
    shape,
  );

  const lengthFt = optPos('lengthFt', input.lengthFt, 'length/side', needsL);
  const widthFt = optPos('widthFt', input.widthFt, 'width', needsW);
  const heightFt = optPos('heightFt', input.heightFt, 'height/depth', needsH);
  const radiusFt = optPos('radiusFt', input.radiusFt, 'radius', needsR);
  const innerLengthFt = optPos(
    'innerLengthFt',
    input.innerLengthFt,
    'inner length',
    shape === 'rectangular_tube',
  );
  const innerWidthFt = optPos(
    'innerWidthFt',
    input.innerWidthFt,
    'inner width',
    shape === 'rectangular_tube',
  );
  let innerRadiusFt: number | undefined;
  if (shape === 'hollow_cylinder') {
    const p = parseNum(input.innerRadiusFt);
    if (p.blank || p.invalid || p.value === null || p.value < 0) {
      errors.innerRadiusFt = 'Enter a non-negative inner radius.';
    } else innerRadiusFt = p.value;
  }

  let pricePerYd3Pkr: number | undefined;
  const price = parseNum(input.pricePerYd3Pkr);
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.pricePerYd3Pkr = 'Enter a non-negative price.';
    } else pricePerYd3Pkr = price.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCubicYard({
      shape,
      lengthFt,
      widthFt,
      heightFt,
      radiusFt,
      innerLengthFt,
      innerWidthFt,
      innerRadiusFt,
      pricePerYd3Pkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate cubic yards.',
      },
      result: null,
    };
  }
}
