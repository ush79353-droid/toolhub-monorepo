import {
  calculateFloorJoistCost,
  calculateFloorJoistSpan,
  NOMINAL_ACTUAL_CM,
  resolveEPsi,
} from './calculation';
import type {
  FloorJoistFieldErrors,
  FloorJoistInput,
  FloorJoistResult,
  NominalJoist,
} from './types';

export interface FloorJoistValidation {
  isValid: boolean;
  errors: FloorJoistFieldErrors;
  result: FloorJoistResult | null;
  derived: Partial<FloorJoistInput>;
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

export function validateFloorJoistInput(
  input: FloorJoistInput,
): FloorJoistValidation {
  const derived: Partial<FloorJoistInput> = {};
  if (input.nominal !== 'custom') {
    const actual = NOMINAL_ACTUAL_CM[input.nominal];
    derived.thicknessCm = String(actual.thicknessCm);
    derived.heightCm = String(actual.heightCm);
  }

  const thicknessRaw =
    input.nominal === 'custom'
      ? input.thicknessCm
      : (derived.thicknessCm ?? input.thicknessCm);
  const heightRaw =
    input.nominal === 'custom'
      ? input.heightCm
      : (derived.heightCm ?? input.heightCm);

  if (input.mode === 'cost') {
    const length = parseNum(input.lengthM);
    const width = parseNum(input.widthM);
    if (length.blank && width.blank) {
      return { isValid: false, errors: {}, result: null, derived };
    }
    const errors: FloorJoistFieldErrors = {};
    const thickness = parseNum(thicknessRaw);
    const spacing = parseNum(input.spacingCm);
    const waste = parseNum(input.wastePct);
    const priceFloor = parseNum(input.priceFloor);
    const priceEnd = parseNum(input.priceEnd);

    if (
      length.blank ||
      length.invalid ||
      length.value === null ||
      !(length.value > 0)
    ) {
      errors.lengthM = 'Enter a positive floor length.';
    }
    if (
      width.blank ||
      width.invalid ||
      width.value === null ||
      !(width.value > 0)
    ) {
      errors.widthM = 'Enter a positive floor width.';
    }
    if (
      thickness.blank ||
      thickness.invalid ||
      thickness.value === null ||
      !(thickness.value > 0)
    ) {
      errors.thicknessCm = 'Enter positive thickness.';
    }
    if (
      spacing.blank ||
      spacing.invalid ||
      spacing.value === null ||
      !(spacing.value > 0)
    ) {
      errors.spacingCm = 'Enter positive spacing.';
    }
    if (
      waste.blank ||
      waste.invalid ||
      waste.value === null ||
      waste.value < 0
    ) {
      errors.wastePct = 'Enter non-negative waste %.';
    }
    if (
      priceFloor.blank ||
      priceFloor.invalid ||
      priceFloor.value === null ||
      priceFloor.value < 0
    ) {
      errors.priceFloor = 'Enter a non-negative price.';
    }
    if (
      priceEnd.blank ||
      priceEnd.invalid ||
      priceEnd.value === null ||
      priceEnd.value < 0
    ) {
      errors.priceEnd = 'Enter a non-negative price.';
    }

    if (Object.keys(errors).length > 0) {
      return { isValid: false, errors, result: null, derived };
    }

    try {
      const result = calculateFloorJoistCost({
        lengthM: length.value!,
        widthM: width.value!,
        thicknessCm: thickness.value!,
        spacingCm: spacing.value!,
        priceFloor: priceFloor.value!,
        priceEnd: priceEnd.value!,
        wastePct: waste.value!,
      });
      return { isValid: true, errors: {}, result, derived };
    } catch (e) {
      return {
        isValid: false,
        errors: {
          form: e instanceof Error ? e.message : 'Could not calculate.',
        },
        result: null,
        derived,
      };
    }
  }

  // Span mode
  const thickness = parseNum(thicknessRaw);
  const height = parseNum(heightRaw);
  const spacing = parseNum(input.spacingCm);
  const load = parseNum(input.loadPsf);
  const customE = parseNum(input.customEPsi);

  if (
    thickness.blank &&
    height.blank &&
    spacing.blank &&
    load.blank
  ) {
    return { isValid: false, errors: {}, result: null, derived };
  }

  const errors: FloorJoistFieldErrors = {};
  if (
    thickness.blank ||
    thickness.invalid ||
    thickness.value === null ||
    !(thickness.value > 0)
  ) {
    errors.thicknessCm = 'Enter positive thickness.';
  }
  if (
    height.blank ||
    height.invalid ||
    height.value === null ||
    !(height.value > 0)
  ) {
    errors.heightCm = 'Enter positive height.';
  }
  if (
    spacing.blank ||
    spacing.invalid ||
    spacing.value === null ||
    !(spacing.value > 0)
  ) {
    errors.spacingCm = 'Enter positive spacing.';
  }
  if (
    load.blank ||
    load.invalid ||
    load.value === null ||
    !(load.value > 0)
  ) {
    errors.loadPsf = 'Enter a positive floor load (psf).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const ePsi = resolveEPsi(
      input.species,
      input.grade,
      input.species === 'custom' ? customE.value : null,
    );
    const result = calculateFloorJoistSpan({
      thicknessCm: thickness.value!,
      heightCm: height.value!,
      spacingCm: spacing.value!,
      ePsi,
      deflection: input.deflection,
      loadPsf: load.value!,
    });
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate span.',
      },
      result: null,
      derived,
    };
  }
}

export function applyNominalDefaults(
  nominal: NominalJoist,
): Partial<FloorJoistInput> {
  if (nominal === 'custom') return {};
  const a = NOMINAL_ACTUAL_CM[nominal];
  return {
    thicknessCm: String(a.thicknessCm),
    heightCm: String(a.heightCm),
  };
}
