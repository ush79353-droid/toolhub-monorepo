import {
  calculateAcBtu,
  calculateGeneralBtu,
} from './calculation';
import {
  createBlankAcInput,
  createBlankGeneralInput,
  createDefaultInput,
  type AcBtuInput,
  type AcBtuResult,
  type BtuCalculatorInput,
  type BtuFieldErrors,
  type GeneralBtuInput,
  type GeneralBtuResult,
} from './types';

function parsePositiveNumber(
  raw: string,
  label: string,
): { ok: true; value: number } | { ok: false; error: string } {
  const t = raw.trim();
  if (!t) return { ok: false, error: `Enter ${label}.` };
  if (!/^\d+(\.\d+)?$/.test(t)) {
    return { ok: false, error: `${label} must be a positive number.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) {
    return { ok: false, error: `${label} must be greater than zero.` };
  }
  return { ok: true, value: n };
}

function parsePositiveInt(
  raw: string,
  label: string,
  min = 1,
): { ok: true; value: number } | { ok: false; error: string } {
  const t = raw.trim();
  if (!t) return { ok: false, error: `Enter ${label}.` };
  if (!/^\d+$/.test(t)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  const n = Number(t);
  if (!Number.isInteger(n) || n < min) {
    return {
      ok: false,
      error: `${label} must be an integer ≥ ${min}.`,
    };
  }
  return { ok: true, value: n };
}

export function evaluateAcBtu(input: AcBtuInput): {
  errors: BtuFieldErrors;
  result: AcBtuResult | null;
  incomplete: boolean;
} {
  const errors: BtuFieldErrors = {};
  const size = parsePositiveNumber(input.size, 'room size');
  if (!size.ok) errors.acSize = size.error;
  const ceiling = parsePositiveNumber(input.ceilingHeight, 'ceiling height');
  if (!ceiling.ok) errors.acCeiling = ceiling.error;
  const people = parsePositiveInt(input.people, 'number of people', 1);
  if (!people.ok) errors.acPeople = people.error;

  const blank =
    !input.size.trim() &&
    !input.ceilingHeight.trim() &&
    !input.people.trim();
  if (blank) return { errors: {}, result: null, incomplete: true };
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const result = calculateAcBtu({
    size: size.ok ? size.value : 0,
    sizeUnit: input.sizeUnit,
    ceilingHeight: ceiling.ok ? ceiling.value : 0,
    ceilingUnit: input.ceilingUnit,
    people: people.ok ? people.value : 0,
    roomType: input.roomType,
    insulation: input.insulation,
    sunExposure: input.sunExposure,
    climate: input.climate,
  });
  return { errors: {}, result, incomplete: false };
}

export function evaluateGeneralBtu(input: GeneralBtuInput): {
  errors: BtuFieldErrors;
  result: GeneralBtuResult | null;
  incomplete: boolean;
} {
  const errors: BtuFieldErrors = {};
  const width = parsePositiveNumber(input.width, 'width');
  if (!width.ok) errors.genWidth = width.error;
  const length = parsePositiveNumber(input.length, 'length');
  if (!length.ok) errors.genLength = length.error;
  const ceiling = parsePositiveNumber(input.ceilingHeight, 'ceiling height');
  if (!ceiling.ok) errors.genCeiling = ceiling.error;
  const temp = parsePositiveNumber(input.tempDiff, 'temperature difference');
  if (!temp.ok) errors.genTempDiff = temp.error;

  const blank =
    !input.width.trim() &&
    !input.length.trim() &&
    !input.ceilingHeight.trim() &&
    !input.tempDiff.trim();
  if (blank) return { errors: {}, result: null, incomplete: true };
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const result = calculateGeneralBtu({
    width: width.ok ? width.value : 0,
    length: length.ok ? length.value : 0,
    ceilingHeight: ceiling.ok ? ceiling.value : 0,
    lengthUnit: input.lengthUnit,
    insulation: input.insulation,
    tempDiff: temp.ok ? temp.value : 0,
    tempUnit: input.tempUnit,
  });
  return { errors: {}, result, incomplete: false };
}

export function resetBtuCalculator(): BtuCalculatorInput {
  return createDefaultInput();
}

export function clearAcCalculator(prev: BtuCalculatorInput): BtuCalculatorInput {
  return { ...prev, ac: createBlankAcInput() };
}

export function clearGeneralCalculator(
  prev: BtuCalculatorInput,
): BtuCalculatorInput {
  return { ...prev, general: createBlankGeneralInput() };
}

export function clearBtuCalculator(): BtuCalculatorInput {
  return {
    ac: createBlankAcInput(),
    general: createBlankGeneralInput(),
  };
}
