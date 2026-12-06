import {
  calculateAluminumWeight,
  lengthToMeters,
} from './calculation';
import type {
  AluminumWeightFieldErrors,
  AluminumWeightInput,
  AluminumWeightResult,
  ShapeId,
} from './types';

export interface AluminumWeightValidation {
  isValid: boolean;
  errors: AluminumWeightFieldErrors;
  result: AluminumWeightResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

function requirePositive(
  parsed: ReturnType<typeof parseNumber>,
  key: keyof AluminumWeightFieldErrors,
  label: string,
  errors: AluminumWeightFieldErrors,
): number | null {
  if (parsed.blank || parsed.invalid || parsed.value === null || parsed.value <= 0) {
    errors[key] = `Enter a positive ${label}.`;
    return null;
  }
  return parsed.value;
}

export function fieldsForShape(shape: ShapeId): {
  length?: boolean;
  width?: boolean;
  thickness?: boolean;
  diameter?: boolean;
  outerDiameter?: boolean;
  wallThickness?: boolean;
} {
  switch (shape) {
    case 'rectangular':
      return { length: true, width: true, thickness: true };
    case 'circular':
    case 'wire':
    case 'hexagonal':
      return { length: true, diameter: true };
    case 'pipe':
      return { length: true, outerDiameter: true, wallThickness: true };
    case 'sphere':
      return { diameter: true };
    default:
      return {};
  }
}

export function validateAluminumWeightInput(
  input: AluminumWeightInput,
): AluminumWeightValidation {
  const fields = fieldsForShape(input.shape);
  const length = parseNumber(input.length);
  const width = parseNumber(input.width);
  const thickness = parseNumber(input.thickness);
  const diameter = parseNumber(input.diameter);
  const outer = parseNumber(input.outerDiameter);
  const wall = parseNumber(input.wallThickness);
  const pieces = parseNumber(input.pieces);

  const relevantBlank =
    (!fields.length || length.blank) &&
    (!fields.width || width.blank) &&
    (!fields.thickness || thickness.blank) &&
    (!fields.diameter || diameter.blank) &&
    (!fields.outerDiameter || outer.blank) &&
    (!fields.wallThickness || wall.blank) &&
    pieces.blank;

  if (relevantBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: AluminumWeightFieldErrors = {};
  const lengthV = fields.length
    ? requirePositive(length, 'length', 'length', errors)
    : 0;
  const widthV = fields.width
    ? requirePositive(width, 'width', 'width', errors)
    : 0;
  const thicknessV = fields.thickness
    ? requirePositive(thickness, 'thickness', 'thickness', errors)
    : 0;
  const diameterV = fields.diameter
    ? requirePositive(
        diameter,
        'diameter',
        input.shape === 'hexagonal' ? 'flat-to-flat width' : 'diameter',
        errors,
      )
    : 0;
  const outerV = fields.outerDiameter
    ? requirePositive(outer, 'outerDiameter', 'outer diameter', errors)
    : 0;
  const wallV = fields.wallThickness
    ? requirePositive(wall, 'wallThickness', 'wall thickness', errors)
    : 0;

  if (
    pieces.blank ||
    pieces.invalid ||
    pieces.value === null ||
    pieces.value <= 0 ||
    !Number.isInteger(pieces.value)
  ) {
    errors.pieces = 'Enter a whole number of pieces (1 or more).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAluminumWeight({
      alloy: input.alloy,
      shape: input.shape,
      lengthM: lengthToMeters(lengthV ?? 0, input.lengthUnit),
      widthM: lengthToMeters(widthV ?? 0, input.lengthUnit),
      thicknessM: lengthToMeters(thicknessV ?? 0, input.lengthUnit),
      diameterM: lengthToMeters(diameterV ?? 0, input.lengthUnit),
      outerDiameterM: lengthToMeters(outerV ?? 0, input.lengthUnit),
      wallThicknessM: lengthToMeters(wallV ?? 0, input.lengthUnit),
      pieces: pieces.value!,
      massUnit: input.massUnit,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate aluminum weight.',
      },
      result: null,
    };
  }
}
