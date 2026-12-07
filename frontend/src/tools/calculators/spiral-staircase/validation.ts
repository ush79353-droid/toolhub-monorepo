import { calculateSpiralStaircase } from './calculation';
import type {
  SpiralStaircaseFieldErrors,
  SpiralStaircaseInput,
  SpiralStaircaseResult,
} from './types';

export interface SpiralStaircaseValidation {
  isValid: boolean;
  errors: SpiralStaircaseFieldErrors;
  result: SpiralStaircaseResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateSpiralStaircaseInput(
  input: SpiralStaircaseInput,
): SpiralStaircaseValidation {
  const fields = [
    input.insideDiameterCm,
    input.outsideDiameterCm,
    input.rotationDeg,
    input.totalRiseM,
    input.maxRiserCm,
  ];
  if (fields.every((f) => f.trim() === '')) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SpiralStaircaseFieldErrors = {};
  const requirePos = (
    key: keyof SpiralStaircaseInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
    if (
      parsed.blank ||
      parsed.invalid ||
      parsed.value === null ||
      !(parsed.value > 0)
    ) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const inside = requirePos(
    'insideDiameterCm',
    parseNum(input.insideDiameterCm),
    'inside diameter',
  );
  const outside = requirePos(
    'outsideDiameterCm',
    parseNum(input.outsideDiameterCm),
    'outside diameter',
  );
  const rotation = requirePos(
    'rotationDeg',
    parseNum(input.rotationDeg),
    'rotation angle',
  );
  const riseM = requirePos(
    'totalRiseM',
    parseNum(input.totalRiseM),
    'total rise',
  );
  const maxRiser = requirePos(
    'maxRiserCm',
    parseNum(input.maxRiserCm),
    'maximum riser',
  );

  if (
    inside != null &&
    outside != null &&
    !(outside > inside)
  ) {
    errors.outsideDiameterCm =
      'Outside diameter must be greater than inside diameter.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSpiralStaircase({
      insideDiameterCm: inside!,
      outsideDiameterCm: outside!,
      rotationDeg: rotation!,
      totalRiseCm: riseM! * 100,
      maxRiserCm: maxRiser!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate spiral staircase.',
      },
      result: null,
    };
  }
}
