import { calculateThinset } from './calculation';
import {
  LENGTH_UNITS,
  TILE_SIZE_OPTIONS,
  trowelNoteForTile,
  type LengthUnit,
  type ThinsetFieldErrors,
  type ThinsetInput,
  type ThinsetResult,
  type TileSizePreset,
} from './types';

export interface ThinsetValidation {
  isValid: boolean;
  errors: ThinsetFieldErrors;
  result: ThinsetResult | null;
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

function toMeters(value: number, unit: LengthUnit): number {
  return value * LENGTH_UNITS.find((u) => u.value === unit)!.toMeters;
}

function isTile(v: string): v is TileSizePreset {
  return TILE_SIZE_OPTIONS.some((o) => o.value === v);
}

export function validateThinsetInput(input: ThinsetInput): ThinsetValidation {
  const L = parseNum(input.length);
  const W = parseNum(input.width);
  const areaOverride = parseNum(input.totalAreaM2);
  const thick = parseNum(input.thicknessMm);
  const dens = parseNum(input.densityKgM3);
  const dry = parseNum(input.dryMaterialPercent);
  const waste = parseNum(input.wastagePercent);
  const bag = parseNum(input.weightPerBagKg);
  const cost = parseNum(input.costPerBagPkr);

  const hasLw = !L.blank && !W.blank;
  const hasArea = !areaOverride.blank;

  if (!hasLw && !hasArea) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ThinsetFieldErrors = {};
  let areaM2 = 0;

  if (hasArea) {
    if (
      areaOverride.invalid ||
      areaOverride.value === null ||
      !(areaOverride.value > 0)
    ) {
      errors.totalAreaM2 = 'Enter a positive area.';
    } else areaM2 = areaOverride.value;
  } else {
    if (L.invalid || L.value === null || !(L.value > 0)) {
      errors.length = 'Enter a positive length.';
    }
    if (W.invalid || W.value === null || !(W.value > 0)) {
      errors.width = 'Enter a positive width.';
    }
    if (!errors.length && !errors.width) {
      areaM2 = toMeters(L.value!, input.lengthUnit) * toMeters(W.value!, input.widthUnit);
    }
  }

  if (thick.blank || thick.invalid || thick.value === null || !(thick.value > 0)) {
    errors.thicknessMm = 'Enter a positive thickness.';
  }

  if (!isTile(input.tileSize)) {
    errors.form = 'Choose a tile size.';
  }

  let wastagePercent = 10;
  if (!waste.blank) {
    if (waste.invalid || waste.value === null || waste.value < 0) {
      errors.wastagePercent = 'Enter a non-negative wastage %.';
    } else wastagePercent = waste.value;
  }

  let weightPerBagKg = 20;
  if (bag.blank || bag.invalid || bag.value === null || !(bag.value > 0)) {
    errors.weightPerBagKg = 'Enter a positive bag weight.';
  } else weightPerBagKg = bag.value;

  let costPerBagPkr = 0;
  if (!cost.blank) {
    if (cost.invalid || cost.value === null || cost.value < 0) {
      errors.costPerBagPkr = 'Enter a non-negative cost.';
    } else costPerBagPkr = cost.value;
  }

  let densityKgM3: number | undefined;
  let dryMaterialPercent: number | undefined;
  if (input.modifySpecs) {
    if (dens.blank || dens.invalid || dens.value === null || !(dens.value > 0)) {
      errors.densityKgM3 = 'Enter a positive density.';
    } else densityKgM3 = dens.value;
    if (
      dry.blank ||
      dry.invalid ||
      dry.value === null ||
      !(dry.value > 0) ||
      dry.value > 100
    ) {
      errors.dryMaterialPercent = 'Enter dry % between 0 and 100.';
    } else dryMaterialPercent = dry.value;
  }

  if (Object.keys(errors).length > 0 || !(areaM2 > 0)) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateThinset({
      areaM2,
      thicknessMm: thick.value!,
      densityKgM3,
      dryMaterialPercent,
      wastagePercent,
      weightPerBagKg,
      costPerBagPkr,
      trowelNote: trowelNoteForTile(input.tileSize),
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
