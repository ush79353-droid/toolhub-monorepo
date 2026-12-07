import { calculateConcreteBlockFill } from './calculation';
import type {
  ConcreteBlockFillFieldErrors,
  ConcreteBlockFillInput,
  ConcreteBlockFillResult,
} from './types';

export interface ConcreteBlockFillValidation {
  isValid: boolean;
  errors: ConcreteBlockFillFieldErrors;
  result: ConcreteBlockFillResult | null;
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

export function validateConcreteBlockFillInput(
  input: ConcreteBlockFillInput,
): ConcreteBlockFillValidation {
  if (input.wallWidthM.trim() === '' && input.wallHeightM.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ConcreteBlockFillFieldErrors = {};
  const requirePos = (
    key: keyof ConcreteBlockFillInput,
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

  const wallWidthM = requirePos('wallWidthM', input.wallWidthM, 'wall width');
  const wallHeightM = requirePos(
    'wallHeightM',
    input.wallHeightM,
    'wall height',
  );
  const blockWidthCm = requirePos(
    'blockWidthCm',
    input.blockWidthCm,
    'block width',
  );
  const blockHeightCm = requirePos(
    'blockHeightCm',
    input.blockHeightCm,
    'block height',
  );
  const blockThicknessCm = requirePos(
    'blockThicknessCm',
    input.blockThicknessCm,
    'block thickness',
  );
  const endWebCm = requirePos('endWebCm', input.endWebCm, 'end web thickness');
  const shellCm = requirePos('shellCm', input.shellCm, 'shell thickness');

  const wasteParsed = parseNum(input.wastePct);
  let wastePct: number | null = null;
  if (
    wasteParsed.blank ||
    wasteParsed.invalid ||
    wasteParsed.value === null ||
    wasteParsed.value < 0
  ) {
    errors.wastePct = 'Enter a non-negative waste percent.';
  } else {
    wastePct = wasteParsed.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateConcreteBlockFill({
      wallWidthM: wallWidthM!,
      wallHeightM: wallHeightM!,
      webCount: input.webCount,
      blockWidthCm: blockWidthCm!,
      blockHeightCm: blockHeightCm!,
      blockThicknessCm: blockThicknessCm!,
      endWebCm: endWebCm!,
      shellCm: shellCm!,
      wastePct: wastePct!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate block fill volume.',
      },
      result: null,
    };
  }
}
