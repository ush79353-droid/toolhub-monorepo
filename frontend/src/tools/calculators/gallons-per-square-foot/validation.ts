import { calculateGallonsPerSquareFoot } from './calculation';
import type {
  GallonsPerSquareFootFieldErrors,
  GallonsPerSquareFootInput,
  GallonsPerSquareFootResult,
} from './types';

export interface GallonsPerSquareFootValidation {
  isValid: boolean;
  errors: GallonsPerSquareFootFieldErrors;
  result: GallonsPerSquareFootResult | null;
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

export function validateGallonsPerSquareFootInput(
  input: GallonsPerSquareFootInput,
): GallonsPerSquareFootValidation {
  const a = parseNum(input.areaFt2);
  const h = parseNum(input.heightFt);
  const v = parseNum(input.volumeGal);
  const g = parseNum(input.galPerFt2);
  const filled =
    Number(!a.blank) + Number(!h.blank) + Number(!v.blank) + Number(!g.blank);
  if (filled < 2) return { isValid: false, errors: {}, result: null };

  const errors: GallonsPerSquareFootFieldErrors = {};
  const optPos = (
    key: keyof GallonsPerSquareFootInput,
    p: ReturnType<typeof parseNum>,
    label: string,
  ): number | undefined => {
    if (p.blank) return undefined;
    if (p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return undefined;
    }
    return p.value;
  };

  const areaFt2 = optPos('areaFt2', a, 'area');
  const heightFt = optPos('heightFt', h, 'height');
  const volumeGal = optPos('volumeGal', v, 'volume');
  const galPerFt2 = optPos('galPerFt2', g, 'gallons per square foot');

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateGallonsPerSquareFoot({
      areaFt2,
      heightFt,
      volumeGal,
      galPerFt2,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate gallons per square foot.',
      },
      result: null,
    };
  }
}
