import { generateFreightClassResult } from './calculation';
import type {
  FcFieldErrors,
  FreightClassInput,
  FreightClassResult,
  LengthUnit,
  MassUnit,
} from './types';
import { LENGTH_UNITS, MASS_UNITS } from './types';

function parsePos(
  raw: string,
  label: string,
  errors: FcFieldErrors,
  key: keyof FcFieldErrors,
  opts?: { allowZero?: boolean; max?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (opts?.allowZero ? n < 0 : n <= 0) {
    errors[key] = opts?.allowZero
      ? `${label} cannot be negative.`
      : `${label} must be greater than zero.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

function isLengthUnit(u: string): u is LengthUnit {
  return LENGTH_UNITS.some((row) => row.value === u);
}

function isMassUnit(u: string): u is MassUnit {
  return MASS_UNITS.some((row) => row.value === u);
}

export function evaluateFreightClass(input: FreightClassInput): {
  errors: FcFieldErrors;
  result: FreightClassResult | null;
} {
  const errors: FcFieldErrors = {};

  if (
    !isLengthUnit(input.lengthUnit) ||
    !isLengthUnit(input.widthUnit) ||
    !isLengthUnit(input.heightUnit) ||
    !isMassUnit(input.massUnit)
  ) {
    errors.form = 'Invalid measurement unit.';
    return { errors, result: null };
  }

  const length = parsePos(input.length, 'length', errors, 'length', {
    max: 1e6,
  });
  const width = parsePos(input.width, 'width', errors, 'width', { max: 1e6 });
  const height = parsePos(input.height, 'height', errors, 'height', {
    max: 1e6,
  });
  const mass = parsePos(input.mass, 'mass', errors, 'mass', { max: 1e9 });

  let ratePerCwt: number | null = null;
  const rateRaw = input.ratePerCwt.trim().replace(/,/g, '');
  if (rateRaw !== '') {
    const r = Number(rateRaw);
    if (!Number.isFinite(r) || r < 0) {
      errors.ratePerCwt = 'Freight rate must be a non-negative number.';
    } else if (r > 1e9) {
      errors.ratePerCwt = 'Freight rate is too large.';
    } else {
      ratePerCwt = r;
    }
  }

  if (
    length == null ||
    width == null ||
    height == null ||
    mass == null ||
    errors.ratePerCwt
  ) {
    return { errors, result: null };
  }

  const fromRow = (u: LengthUnit) =>
    LENGTH_UNITS.find((row) => row.value === u)!.toMeters;
  const massRow = MASS_UNITS.find((row) => row.value === input.massUnit)!;

  return {
    errors,
    result: generateFreightClassResult({
      lengthM: length * fromRow(input.lengthUnit),
      widthM: width * fromRow(input.widthUnit),
      heightM: height * fromRow(input.heightUnit),
      massKg: mass * massRow.toKg,
      ratePerCwt,
      currency: input.currency,
    }),
  };
}
