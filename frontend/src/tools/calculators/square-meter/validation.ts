import { calculateSquareMeter } from './calculation';
import type {
  SquareMeterFieldErrors,
  SquareMeterInput,
  SquareMeterResult,
} from './types';

export interface SquareMeterValidation {
  isValid: boolean;
  errors: SquareMeterFieldErrors;
  result: SquareMeterResult | null;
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

function requirePos(
  errors: SquareMeterFieldErrors,
  key: keyof SquareMeterInput,
  raw: string,
  label: string,
): number | null {
  const parsed = parseNum(raw);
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
}

export function validateSquareMeterInput(
  input: SquareMeterInput,
): SquareMeterValidation {
  const relevantBlank = (() => {
    switch (input.shape) {
      case 'square':
        return input.sideA.trim() === '';
      case 'rectangle':
        return input.sideA.trim() === '' && input.sideB.trim() === '';
      case 'circle':
        return input.radius.trim() === '';
      case 'triangle':
        return input.base.trim() === '' && input.height.trim() === '';
      case 'pentagon':
      case 'hexagon':
      case 'octagon':
        return input.side.trim() === '';
      case 'custom':
        return input.areaManual.trim() === '';
      default:
        return true;
    }
  })();

  if (relevantBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SquareMeterFieldErrors = {};
  let sideAM: number | undefined;
  let sideBM: number | undefined;
  let radiusM: number | undefined;
  let baseM: number | undefined;
  let heightM: number | undefined;
  let sideM: number | undefined;
  let areaM2: number | undefined;

  switch (input.shape) {
    case 'square':
      sideAM = requirePos(errors, 'sideA', input.sideA, 'side') ?? undefined;
      break;
    case 'rectangle':
      sideAM = requirePos(errors, 'sideA', input.sideA, 'side A') ?? undefined;
      sideBM = requirePos(errors, 'sideB', input.sideB, 'side B') ?? undefined;
      break;
    case 'circle':
      radiusM = requirePos(errors, 'radius', input.radius, 'radius') ?? undefined;
      break;
    case 'triangle':
      baseM = requirePos(errors, 'base', input.base, 'base') ?? undefined;
      heightM =
        requirePos(errors, 'height', input.height, 'height') ?? undefined;
      break;
    case 'pentagon':
    case 'hexagon':
    case 'octagon':
      sideM = requirePos(errors, 'side', input.side, 'side') ?? undefined;
      break;
    case 'custom':
      areaM2 =
        requirePos(errors, 'areaManual', input.areaManual, 'area') ?? undefined;
      break;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSquareMeter({
      shape: input.shape,
      sideAM,
      sideBM,
      radiusM,
      baseM,
      heightM,
      sideM,
      areaM2,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate square meters.',
      },
      result: null,
    };
  }
}
