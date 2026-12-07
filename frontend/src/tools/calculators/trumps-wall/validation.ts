import { calculateTrumpsWall, type TrumpsWallResult } from './calculation';
import type { TrumpsWallFieldErrors, TrumpsWallInput } from './types';

export interface TrumpsWallValidation {
  isValid: boolean;
  errors: TrumpsWallFieldErrors;
  result: TrumpsWallResult | null;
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

export function validateTrumpsWallInput(
  input: TrumpsWallInput,
): TrumpsWallValidation {
  const L = parseNum(input.lengthMi);
  const H = parseNum(input.heightFt);
  if (L.blank || H.blank) return { isValid: false, errors: {}, result: null };

  const errors: TrumpsWallFieldErrors = {};
  if (L.invalid || !(L.value! > 0)) errors.lengthMi = 'Enter a positive length.';
  if (H.invalid || !(H.value! > 0)) errors.heightFt = 'Enter a positive height.';

  const asm = parseNum(input.assemblyPerElementUsd);
  const life = parseNum(input.projectLifetimeYears);
  const guards = parseNum(input.guardsPerMile);
  const price = parseNum(input.concretePricePerYd3);
  const dist = parseNum(input.avgDistanceMi);
  const freight = parseNum(input.freightPricePerMi);
  const maint = parseNum(input.maintenanceRatePercent);

  let assemblyPerElementUsd = 284.625;
  let projectLifetimeYears = 10;
  let guardsPerMile = 0;
  let concretePricePerYd3 = 350;
  let avgDistanceMi = 150;
  let freightPricePerMi = 4;
  let maintenanceRate = 0.15;

  if (!asm.blank) {
    if (asm.invalid || asm.value! < 0) errors.assemblyPerElementUsd = 'Invalid assembly cost.';
    else assemblyPerElementUsd = asm.value!;
  }
  if (!life.blank) {
    if (life.invalid || !(life.value! > 0)) errors.projectLifetimeYears = 'Enter positive years.';
    else projectLifetimeYears = life.value!;
  }
  if (!guards.blank) {
    if (guards.invalid || guards.value! < 0) errors.guardsPerMile = 'Invalid guards.';
    else guardsPerMile = guards.value!;
  }
  if (!price.blank) {
    if (price.invalid || !(price.value! > 0)) errors.concretePricePerYd3 = 'Invalid price.';
    else concretePricePerYd3 = price.value!;
  }
  if (!dist.blank) {
    if (dist.invalid || !(dist.value! > 0)) errors.avgDistanceMi = 'Invalid distance.';
    else avgDistanceMi = dist.value!;
  }
  if (!freight.blank) {
    if (freight.invalid || freight.value! < 0) errors.freightPricePerMi = 'Invalid freight price.';
    else freightPricePerMi = freight.value!;
  }
  if (!maint.blank) {
    if (maint.invalid || maint.value! < 0) errors.maintenanceRatePercent = 'Invalid rate.';
    else maintenanceRate = maint.value! / 100;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateTrumpsWall({
      lengthMi: L.value!,
      heightFt: H.value!,
      assemblyPerElementUsd,
      projectLifetimeYears,
      guardsPerMile,
      concretePricePerYd3,
      avgDistanceMi,
      freightPricePerMi,
      maintenanceRate,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
