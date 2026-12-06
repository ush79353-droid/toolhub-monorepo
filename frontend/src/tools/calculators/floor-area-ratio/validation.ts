import { calculateFloorAreaRatio } from './calculation';
import type {
  FloorAreaRatioFieldErrors,
  FloorAreaRatioInput,
  FloorAreaRatioResult,
} from './types';

export interface FloorAreaRatioValidation {
  isValid: boolean;
  errors: FloorAreaRatioFieldErrors;
  result: FloorAreaRatioResult | null;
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

function optionalNonNeg(
  key: keyof FloorAreaRatioInput,
  parsed: ReturnType<typeof parseNum>,
  errors: FloorAreaRatioFieldErrors,
  label: string,
): number | null {
  if (parsed.blank) return null;
  if (parsed.invalid || parsed.value === null || parsed.value < 0) {
    errors[key] = `Enter a valid ${label}.`;
    return null;
  }
  return parsed.value;
}

export function validateFloorAreaRatioInput(
  input: FloorAreaRatioInput,
): FloorAreaRatioValidation {
  const carpet = parseNum(input.carpetArea);
  const built = parseNum(input.builtUpArea);
  const ratioPct = parseNum(input.carpetToBuiltUpRatioPct);
  const units = parseNum(input.numberOfUnits);
  const common = parseNum(input.commonArea);
  const open = parseNum(input.openSpaceArea);
  const land = parseNum(input.totalLandArea);
  const indoor = parseNum(input.indoorArea);
  const walls = parseNum(input.wallsArea);

  const empty =
    carpet.blank &&
    built.blank &&
    ratioPct.blank &&
    units.blank &&
    common.blank &&
    open.blank &&
    land.blank &&
    indoor.blank &&
    walls.blank;
  if (empty) return { isValid: false, errors: {}, result: null };

  const errors: FloorAreaRatioFieldErrors = {};

  if (units.blank || units.invalid || units.value === null || !(units.value > 0)) {
    errors.numberOfUnits = 'Enter a positive number of units.';
  }

  if (!carpet.blank && (carpet.invalid || carpet.value === null || !(carpet.value > 0))) {
    errors.carpetArea = 'Enter a positive carpet area.';
  }
  if (!built.blank && (built.invalid || built.value === null || !(built.value > 0))) {
    errors.builtUpArea = 'Enter a positive built-up area.';
  }
  let ratioFraction: number | null = null;
  if (!ratioPct.blank) {
    if (
      ratioPct.invalid ||
      ratioPct.value === null ||
      !(ratioPct.value > 0) ||
      ratioPct.value > 100
    ) {
      errors.carpetToBuiltUpRatioPct = 'Enter a ratio between 0 and 100%.';
    } else {
      ratioFraction = ratioPct.value / 100;
    }
  }

  const commonArea = optionalNonNeg('commonArea', common, errors, 'common area');
  const openSpaceArea = optionalNonNeg(
    'openSpaceArea',
    open,
    errors,
    'open space area',
  );
  let totalLandArea: number | null = null;
  if (!land.blank) {
    if (land.invalid || land.value === null || !(land.value > 0)) {
      errors.totalLandArea = 'Enter a positive total land area.';
    } else {
      totalLandArea = land.value;
    }
  }
  const indoorArea = optionalNonNeg('indoorArea', indoor, errors, 'indoor area');
  const wallsArea = optionalNonNeg('wallsArea', walls, errors, 'walls area');

  const hasPair =
    (!carpet.blank && !built.blank) ||
    (!carpet.blank && ratioFraction !== null) ||
    (!built.blank && ratioFraction !== null) ||
    (indoorArea !== null && wallsArea !== null);
  if (!hasPair && Object.keys(errors).length === 0) {
    errors.form =
      'Enter carpet and built-up areas, or one of them with the carpet-to-built-up ratio.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFloorAreaRatio({
      carpetArea: carpet.blank ? null : carpet.value,
      builtUpArea: built.blank ? null : built.value,
      carpetToBuiltUpRatio: ratioFraction,
      numberOfUnits: units.value!,
      commonArea,
      openSpaceArea,
      totalLandArea,
      indoorArea,
      wallsArea,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate floor area ratio.',
      },
      result: null,
    };
  }
}
