import { calculateFireGlass } from './calculation';
import type {
  FireGlassFieldErrors,
  FireGlassInput,
  FireGlassResult,
} from './types';

export interface FireGlassValidation {
  isValid: boolean;
  errors: FireGlassFieldErrors;
  result: FireGlassResult | null;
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

export function validateFireGlassInput(
  input: FireGlassInput,
): FireGlassValidation {
  const dens = parseNum(input.densityGPerCm3);
  const L = parseNum(input.lengthCm);
  const W = parseNum(input.widthCm);
  const S = parseNum(input.sideCm);
  const Dia = parseNum(input.diameterCm);
  const Dep = parseNum(input.depthCm);

  const dimsBlank =
    input.shape === 'rectangular'
      ? L.blank && W.blank
      : input.shape === 'square'
        ? S.blank
        : Dia.blank;
  if (dens.blank && dimsBlank && Dep.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FireGlassFieldErrors = {};
  const requirePos = (
    key: keyof FireGlassInput,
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

  const density = requirePos('densityGPerCm3', dens, 'density');
  const depth = requirePos('depthCm', Dep, 'depth');
  let length: number | null = null;
  let width: number | null = null;
  let side: number | null = null;
  let diameter: number | null = null;
  if (input.shape === 'rectangular') {
    length = requirePos('lengthCm', L, 'length');
    width = requirePos('widthCm', W, 'width');
  } else if (input.shape === 'square') {
    side = requirePos('sideCm', S, 'side');
  } else {
    diameter = requirePos('diameterCm', Dia, 'diameter');
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFireGlass({
      densityGPerCm3: density!,
      shape: input.shape,
      lengthCm: length,
      widthCm: width,
      sideCm: side,
      diameterCm: diameter,
      depthCm: depth!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate fire glass.',
      },
      result: null,
    };
  }
}
