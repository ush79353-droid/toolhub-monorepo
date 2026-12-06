import {
  areaToSqFt,
  calculateAcTonnage,
  feetToLength,
  lengthToFeet,
  sqFtToArea,
} from './calculation';
import type {
  AcTonnageFieldErrors,
  AcTonnageInput,
  AcTonnageResult,
  AreaUnit,
  LengthUnit,
} from './types';

export interface AcTonnageValidation {
  isValid: boolean;
  errors: AcTonnageFieldErrors;
  result: AcTonnageResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function formatMeasure(value: number, digits = 2): string {
  const n = Number(value.toFixed(digits));
  return String(n);
}

export function resolveFloorAreaSqFt(input: AcTonnageInput): {
  areaSqFt: number | null;
  errors: AcTonnageFieldErrors;
} {
  const area = parseNumber(input.floorArea);
  const length = parseNumber(input.length);
  const width = parseNumber(input.width);
  const errors: AcTonnageFieldErrors = {};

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
    errors.length = 'Enter a positive length (or enter floor area).';
  }
  if (width.blank || width.invalid || width.value === null || width.value <= 0) {
    errors.width = 'Enter a positive width (or enter floor area).';
  }
  if (Object.keys(errors).length > 0) {
    return { areaSqFt: null, errors };
  }

  const lFt = lengthToFeet(length.value!, input.lengthUnit);
  const wFt = lengthToFeet(width.value!, input.lengthUnit);
  return { areaSqFt: lFt * wFt, errors };
}

export function syncAreaFromDimensions(input: AcTonnageInput): AcTonnageInput {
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
  input: AcTonnageInput,
  next: LengthUnit,
  field: 'lengthUnit' | 'heightUnit',
): AcTonnageInput {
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
  input: AcTonnageInput,
  next: AreaUnit,
): AcTonnageInput {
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

export function validateAcTonnageInput(
  input: AcTonnageInput,
): AcTonnageValidation {
  const { areaSqFt, errors: areaErrors } = resolveFloorAreaSqFt(input);
  const ceiling = parseNumber(input.ceilingHeight);
  const occupants = parseNumber(input.occupants);
  const windows = parseNumber(input.windows);
  const doors = parseNumber(input.exteriorDoors);

  const errors: AcTonnageFieldErrors = { ...areaErrors };

  const nothingEntered =
    areaSqFt === null &&
    ceiling.blank &&
    occupants.blank &&
    (input.method === 'quick' || (windows.blank && doors.blank));

  if (nothingEntered && Object.keys(errors).length === 0) {
    return { isValid: false, errors: {}, result: null };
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

  if (input.method === 'manualJ') {
    if (
      windows.blank ||
      windows.invalid ||
      windows.value === null ||
      windows.value < 0 ||
      !Number.isInteger(windows.value)
    ) {
      errors.windows = 'Enter a whole number of windows (0 or more).';
    }
    if (
      doors.blank ||
      doors.invalid ||
      doors.value === null ||
      doors.value < 0 ||
      !Number.isInteger(doors.value)
    ) {
      errors.exteriorDoors = 'Enter a whole number of exterior doors (0 or more).';
    }
  }

  if (Object.keys(errors).length > 0 || areaSqFt === null) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAcTonnage({
      method: input.method,
      areaSqFt,
      ceilingFt: lengthToFeet(ceiling.value!, input.heightUnit),
      occupants: occupants.value!,
      roomType: input.roomType,
      sunlight: input.sunlight,
      insulation: input.insulation,
      windows: input.method === 'manualJ' ? windows.value! : 0,
      exteriorDoors: input.method === 'manualJ' ? doors.value! : 0,
    });
    return { isValid: true, errors: {}, result };
  } catch {
    return {
      isValid: false,
      errors: { form: 'Could not calculate AC tonnage.' },
      result: null,
    };
  }
}
