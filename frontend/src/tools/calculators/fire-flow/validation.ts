import { calculateFireFlow } from './calculation';
import type {
  FireFlowFieldErrors,
  FireFlowInput,
  FireFlowResult,
} from './types';

export interface FireFlowValidation {
  isValid: boolean;
  errors: FireFlowFieldErrors;
  result: FireFlowResult | null;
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

export function validateFireFlowInput(
  input: FireFlowInput,
): FireFlowValidation {
  if (input.lengthM.trim() === '' && input.widthM.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FireFlowFieldErrors = {};
  const pos = (
    key: keyof FireFlowInput,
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

  const lengthM = pos('lengthM', input.lengthM, 'length');
  const widthM = pos('widthM', input.widthM, 'width');
  let heightM: number | undefined;
  if (input.method === 'isu') {
    heightM = pos('heightM', input.heightM, 'height') ?? undefined;
  }

  const inv = parseNum(input.involvementPct);
  let involvementPct: number | null = null;
  if (
    inv.blank ||
    inv.invalid ||
    inv.value === null ||
    !(inv.value > 0) ||
    inv.value > 100
  ) {
    errors.involvementPct = 'Enter involvement between 0 and 100%.';
  } else involvementPct = inv.value;

  const floors = parseNum(input.burningFloors);
  let burningFloors: number | null = null;
  if (
    floors.blank ||
    floors.invalid ||
    floors.value === null ||
    !(floors.value > 0) ||
    !Number.isInteger(floors.value) ||
    floors.value > 4
  ) {
    errors.burningFloors = 'Enter 1–4 burning floors.';
  } else burningFloors = floors.value;

  const intExp = parseNum(input.interiorExposures);
  let interiorExposures = 0;
  if (!intExp.blank) {
    if (
      intExp.invalid ||
      intExp.value === null ||
      !Number.isInteger(intExp.value) ||
      intExp.value < 0 ||
      intExp.value > 5
    ) {
      errors.interiorExposures = 'Enter an integer 0–5.';
    } else interiorExposures = intExp.value;
  }

  const extExp = parseNum(input.exteriorExposures);
  let exteriorExposures = 0;
  if (!extExp.blank) {
    if (
      extExp.invalid ||
      extExp.value === null ||
      !Number.isInteger(extExp.value) ||
      extExp.value < 0
    ) {
      errors.exteriorExposures = 'Enter a non-negative integer.';
    } else exteriorExposures = extExp.value;
  }

  if (
    Object.keys(errors).length > 0 ||
    lengthM === null ||
    widthM === null ||
    involvementPct === null ||
    burningFloors === null ||
    (input.method === 'isu' && heightM === undefined)
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFireFlow({
      method: input.method,
      lengthM,
      widthM,
      heightM,
      involvementPct,
      burningFloors,
      interiorExposures,
      exteriorExposures,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate fire flow.',
      },
      result: null,
    };
  }
}
