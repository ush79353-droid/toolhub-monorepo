import {
  calculateDiamondWeight,
  convertLength,
  convertLengthToMm,
} from './calculation';
import type {
  DiamondWeightFieldErrors,
  DiamondWeightInput,
  DiamondWeightResult,
  LengthUnit,
} from './types';
import { DIAMOND_SHAPES, LENGTH_UNITS, shapeUsesDiameter } from './types';

const MAX_MM = 500;

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

function requirePositive(
  raw: string,
  emptyMsg: string,
  zeroMsg: string
): { value: number | null; error?: string } {
  const p = parsePositive(raw);
  if (p.blank) return { value: null, error: emptyMsg };
  if (p.invalid || p.value == null) return { value: null, error: emptyMsg };
  if (p.value <= 0) return { value: null, error: zeroMsg };
  return { value: p.value };
}

function parseMultiplier(
  raw: string,
  label: string
): { value: number; error?: string } {
  const p = parsePositive(raw);
  if (p.blank) return { value: 1 };
  if (p.invalid || p.value == null || p.value <= 0) {
    return { value: 1, error: `${label} must be greater than zero.` };
  }
  if (p.value > 5) {
    return { value: 1, error: `${label} is too large.` };
  }
  return { value: p.value };
}

export function evaluateDiamondWeight(input: DiamondWeightInput): {
  errors: DiamondWeightFieldErrors;
  result: DiamondWeightResult | null;
} {
  const errors: DiamondWeightFieldErrors = {};

  if (!(DIAMOND_SHAPES as readonly string[]).includes(input.shape)) {
    return { errors: { form: 'Please select a diamond shape.' }, result: null };
  }
  if (!(LENGTH_UNITS as readonly string[]).includes(input.unit)) {
    return { errors: { form: 'Please select a valid unit.' }, result: null };
  }

  const depthReq = requirePositive(
    input.depth,
    'Please enter a valid depth.',
    'Depth must be greater than zero.'
  );
  if (depthReq.error) errors.depth = depthReq.error;

  let diameterMm: number | null = null;
  let lengthMm: number | null = null;
  let widthMm: number | null = null;

  if (shapeUsesDiameter(input.shape)) {
    const d = requirePositive(
      input.diameter,
      'Please enter a valid diameter.',
      'Diameter must be greater than zero.'
    );
    if (d.error) errors.diameter = d.error;
    else if (d.value != null) {
      diameterMm = convertLengthToMm(d.value, input.unit);
    }
  } else {
    const l = requirePositive(
      input.length,
      'Please enter a valid length.',
      'Length must be greater than zero.'
    );
    const w = requirePositive(
      input.width,
      'Please enter a valid width.',
      'Width must be greater than zero.'
    );
    if (l.error) errors.length = l.error;
    if (w.error) errors.width = w.error;
    if (l.value != null) lengthMm = convertLengthToMm(l.value, input.unit);
    if (w.value != null) widthMm = convertLengthToMm(w.value, input.unit);
  }

  const wc = parseMultiplier(input.weightCorrection, 'Weight correction factor');
  if (wc.error) errors.weightCorrection = wc.error;
  const af = parseMultiplier(input.adjustmentFactor, 'Adjustment factor');
  if (af.error) errors.adjustmentFactor = af.error;

  if (Object.keys(errors).length > 0 || depthReq.value == null) {
    return { errors, result: null };
  }

  const depthMm = convertLengthToMm(depthReq.value, input.unit);
  if (
    depthMm > MAX_MM ||
    (diameterMm != null && diameterMm > MAX_MM) ||
    (lengthMm != null && lengthMm > MAX_MM) ||
    (widthMm != null && widthMm > MAX_MM)
  ) {
    return {
      errors: { form: 'Dimensions are too large for a gemstone estimate.' },
      result: null,
    };
  }

  try {
    return {
      errors,
      result: calculateDiamondWeight({
        shape: input.shape,
        diameterMm,
        lengthMm,
        widthMm,
        depthMm,
        girdle: input.girdle,
        weightCorrection: wc.value,
        adjustmentFactor: af.value,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to estimate diamond weight.' },
      result: null,
    };
  }
}

export function convertInputUnits(
  input: DiamondWeightInput,
  nextUnit: LengthUnit
): DiamondWeightInput {
  if (nextUnit === input.unit) return input;
  const patch: DiamondWeightInput = { ...input, unit: nextUnit };
  for (const key of ['diameter', 'length', 'width', 'depth'] as const) {
    const p = parsePositive(input[key]);
    if (p.value == null || p.blank || p.invalid) continue;
    patch[key] = String(
      Number(convertLength(p.value, input.unit, nextUnit).toPrecision(10))
    );
  }
  return patch;
}
