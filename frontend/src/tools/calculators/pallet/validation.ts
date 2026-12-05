import { generatePalletResult, lengthToMeters, massToKg } from './calculation';
import { LENGTH_UNITS, MASS_UNITS } from './types';
import type {
  LengthUnit,
  MassUnit,
  PalletFieldErrors,
  PalletInput,
  PalletResult,
} from './types';

function parsePos(
  raw: string,
  label: string,
  errors: PalletFieldErrors,
  key: keyof PalletFieldErrors,
  opts?: { allowZero?: boolean; max?: number; optional?: boolean }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (opts?.optional) return null;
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

export function evaluatePallet(input: PalletInput): {
  errors: PalletFieldErrors;
  result: PalletResult | null;
} {
  const errors: PalletFieldErrors = {};

  if (
    !isLengthUnit(input.palletUnit) ||
    !isLengthUnit(input.heightUnit) ||
    !isLengthUnit(input.packageUnit) ||
    !isMassUnit(input.massUnit)
  ) {
    errors.form = 'Invalid measurement unit.';
    return { errors, result: null };
  }

  const length = parsePos(input.length, 'pallet length', errors, 'length', {
    max: 1e5,
  });
  const width = parsePos(input.width, 'pallet width', errors, 'width', {
    max: 1e5,
  });
  const maxLoadHeight = parsePos(
    input.maxLoadHeight,
    'maximum load height',
    errors,
    'maxLoadHeight',
    { max: 1e5 }
  );
  const sideA = parsePos(input.sideA, 'side A', errors, 'sideA', { max: 1e5 });
  const sideB = parsePos(input.sideB, 'side B', errors, 'sideB', { max: 1e5 });
  const sideC = parsePos(input.sideC, 'side C', errors, 'sideC', { max: 1e5 });

  const weightEnabled = input.weightMode === 'yes';
  let packageWeight: number | null = null;
  let palletTare: number | null = null;
  let maxPalletLoad: number | null = null;

  if (weightEnabled) {
    packageWeight = parsePos(
      input.packageWeight,
      'package weight',
      errors,
      'packageWeight',
      { max: 1e7 }
    );
    palletTare = parsePos(
      input.palletTare,
      'pallet tare weight',
      errors,
      'palletTare',
      { allowZero: true, max: 1e7 }
    );
    maxPalletLoad = parsePos(
      input.maxPalletLoad,
      'maximum pallet load',
      errors,
      'maxPalletLoad',
      { max: 1e8 }
    );
    if (
      palletTare != null &&
      maxPalletLoad != null &&
      maxPalletLoad < palletTare
    ) {
      errors.maxPalletLoad =
        'Maximum load must be ≥ pallet tare weight.';
    }
  }

  if (
    length == null ||
    width == null ||
    maxLoadHeight == null ||
    sideA == null ||
    sideB == null ||
    sideC == null ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generatePalletResult({
      presetId: input.presetId,
      palletLengthM: lengthToMeters(length, input.palletUnit),
      palletWidthM: lengthToMeters(width, input.palletUnit),
      maxLoadHeightM: lengthToMeters(maxLoadHeight, input.heightUnit),
      sideAM: lengthToMeters(sideA, input.packageUnit),
      sideBM: lengthToMeters(sideB, input.packageUnit),
      sideCM: lengthToMeters(sideC, input.packageUnit),
      weightEnabled,
      packageWeightKg:
        packageWeight != null
          ? massToKg(packageWeight, input.massUnit)
          : null,
      palletTareKg:
        palletTare != null ? massToKg(palletTare, input.massUnit) : null,
      maxLoadKg:
        maxPalletLoad != null
          ? massToKg(maxPalletLoad, input.massUnit)
          : null,
    }),
  };
}
