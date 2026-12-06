import {
  areaToSqFt,
  calculateAcRoomSize,
  capacityToBtu,
  feetToLength,
  lengthToFeet,
  sqFtToArea,
} from './calculation';
import type {
  AcRoomSizeFieldErrors,
  AcRoomSizeInput,
  AcRoomSizeResult,
  AreaUnit,
  LengthUnit,
} from './types';

export interface AcRoomSizeValidation {
  isValid: boolean;
  errors: AcRoomSizeFieldErrors;
  result: AcRoomSizeResult | null;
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

export function formatMeasure(value: number, digits = 2): string {
  return String(Number(value.toFixed(digits)));
}

export function resolveFloorAreaSqFt(input: AcRoomSizeInput): {
  areaSqFt: number | null;
  errors: AcRoomSizeFieldErrors;
} {
  const area = parseNumber(input.floorArea);
  const length = parseNumber(input.length);
  const width = parseNumber(input.width);
  const errors: AcRoomSizeFieldErrors = {};

  if (!area.blank && !area.invalid && area.value !== null) {
    if (area.value <= 0) {
      errors.floorArea = 'Floor area must be greater than zero.';
      return { areaSqFt: null, errors };
    }
    return { areaSqFt: areaToSqFt(area.value, input.areaUnit), errors };
  }

  if (length.blank && width.blank && area.blank) {
    return { areaSqFt: null, errors };
  }

  if (length.blank || length.invalid || length.value === null || length.value <= 0) {
    errors.length = 'Enter a positive length (or floor area).';
  }
  if (width.blank || width.invalid || width.value === null || width.value <= 0) {
    errors.width = 'Enter a positive width (or floor area).';
  }
  if (Object.keys(errors).length > 0) return { areaSqFt: null, errors };

  return {
    areaSqFt:
      lengthToFeet(length.value!, input.lengthUnit) *
      lengthToFeet(width.value!, input.lengthUnit),
    errors,
  };
}

export function syncAreaFromDimensions(input: AcRoomSizeInput): AcRoomSizeInput {
  const length = parseNumber(input.length);
  const width = parseNumber(input.width);
  if (
    length.value === null ||
    width.value === null ||
    length.value <= 0 ||
    width.value <= 0
  ) {
    return input;
  }
  const sqFt =
    lengthToFeet(length.value, input.lengthUnit) *
    lengthToFeet(width.value, input.lengthUnit);
  return {
    ...input,
    floorArea: formatMeasure(sqFtToArea(sqFt, input.areaUnit)),
  };
}

export function convertLengthUnit(
  input: AcRoomSizeInput,
  next: LengthUnit,
  field: 'lengthUnit' | 'heightUnit',
): AcRoomSizeInput {
  if (field === 'lengthUnit') {
    if (input.lengthUnit === next) return input;
    const convert = (raw: string) => {
      const p = parseNumber(raw);
      if (p.value === null) return raw;
      return formatMeasure(
        feetToLength(lengthToFeet(p.value, input.lengthUnit), next),
      );
    };
    return {
      ...input,
      lengthUnit: next,
      length: convert(input.length),
      width: convert(input.width),
    };
  }
  if (input.heightUnit === next) return input;
  const p = parseNumber(input.ceilingHeight);
  return {
    ...input,
    heightUnit: next,
    ceilingHeight:
      p.value === null
        ? input.ceilingHeight
        : formatMeasure(feetToLength(lengthToFeet(p.value, input.heightUnit), next)),
  };
}

export function convertAreaUnit(
  input: AcRoomSizeInput,
  next: AreaUnit,
): AcRoomSizeInput {
  if (input.areaUnit === next) return input;
  const p = parseNumber(input.floorArea);
  return {
    ...input,
    areaUnit: next,
    floorArea:
      p.value === null
        ? input.floorArea
        : formatMeasure(sqFtToArea(areaToSqFt(p.value, input.areaUnit), next)),
  };
}

export function validateAcRoomSizeInput(
  input: AcRoomSizeInput,
): AcRoomSizeValidation {
  const { areaSqFt, errors: areaErrors } = resolveFloorAreaSqFt(input);
  const ceiling = parseNumber(input.ceilingHeight);
  const occupants = parseNumber(input.occupants);
  const current = parseNumber(input.currentCapacity);
  const errors: AcRoomSizeFieldErrors = { ...areaErrors };

  if (
    areaSqFt === null &&
    ceiling.blank &&
    occupants.blank &&
    (input.mode === 'purchase' || current.blank)
  ) {
    if (Object.keys(errors).length === 0) {
      return { isValid: false, errors: {}, result: null };
    }
  }

  if (areaSqFt === null && !errors.floorArea && !errors.length && !errors.width) {
    errors.floorArea = 'Enter floor area or length and width.';
  }
  if (
    ceiling.blank ||
    ceiling.invalid ||
    ceiling.value === null ||
    ceiling.value <= 0
  ) {
    errors.ceilingHeight = 'Enter a positive ceiling height.';
  }
  if (
    occupants.blank ||
    occupants.invalid ||
    occupants.value === null ||
    occupants.value < 0 ||
    !Number.isInteger(occupants.value)
  ) {
    errors.occupants = 'Enter a whole number of occupants (0 or more).';
  }

  let currentCapacityBtu: number | null = null;
  if (input.mode === 'check') {
    if (
      current.blank ||
      current.invalid ||
      current.value === null ||
      current.value <= 0
    ) {
      errors.currentCapacity = 'Enter your air conditioner capacity.';
    } else {
      currentCapacityBtu = capacityToBtu(
        current.value,
        input.currentCapacityUnit,
      );
    }
  }

  if (Object.keys(errors).length > 0 || areaSqFt === null) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAcRoomSize({
      mode: input.mode,
      areaSqFt,
      ceilingFt: lengthToFeet(ceiling.value!, input.heightUnit),
      occupants: occupants.value!,
      roomType: input.roomType,
      sunlight: input.sunlight,
      currentCapacityBtu,
    });
    return { isValid: true, errors: {}, result };
  } catch {
    return {
      isValid: false,
      errors: { form: 'Could not calculate recommended size.' },
      result: null,
    };
  }
}
