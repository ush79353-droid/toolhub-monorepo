import { calculateGrout } from './calculation';
import type { GroutFieldErrors, GroutInput, GroutResult } from './types';

export interface GroutValidation {
  isValid: boolean;
  errors: GroutFieldErrors;
  result: GroutResult | null;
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

export function validateGroutInput(input: GroutInput): GroutValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const tl = parseNum(input.tileLengthCm);
  const tw = parseNum(input.tileWidthCm);
  const g = parseNum(input.gapWidthMm);
  const d = parseNum(input.gapDepthMm);
  const dens = parseNum(input.densityKgM3);
  const dry = parseNum(input.dryMaterialPct);
  const bag = parseNum(input.weightPerBagKg);

  if (L.blank || W.blank || tl.blank || tw.blank || g.blank || d.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: GroutFieldErrors = {};
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive length.';
  }
  if (W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive width.';
  }
  if (tl.invalid || tl.value === null || !(tl.value > 0)) {
    errors.tileLengthCm = 'Enter a positive tile length.';
  }
  if (tw.invalid || tw.value === null || !(tw.value > 0)) {
    errors.tileWidthCm = 'Enter a positive tile width.';
  }
  if (g.invalid || g.value === null || g.value < 0) {
    errors.gapWidthMm = 'Enter a non-negative gap width.';
  }
  if (d.invalid || d.value === null || !(d.value > 0)) {
    errors.gapDepthMm = 'Enter a positive gap depth.';
  }

  let densityKgM3 = 1600;
  let dryMaterialPct = 50;
  let weightPerBagKg = 1;
  if (input.showMaterial) {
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
      errors.dryMaterialPct = 'Enter dry material % in (0, 100].';
    } else dryMaterialPct = dry.value;
    if (bag.blank || bag.invalid || bag.value === null || !(bag.value > 0)) {
      errors.weightPerBagKg = 'Enter a positive bag weight.';
    } else weightPerBagKg = bag.value;
  } else if (!bag.blank) {
    if (bag.invalid || bag.value === null || !(bag.value > 0)) {
      errors.weightPerBagKg = 'Enter a positive bag weight.';
    } else weightPerBagKg = bag.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateGrout({
      lengthM: L.value!,
      widthM: W.value!,
      tileLengthCm: tl.value!,
      tileWidthCm: tw.value!,
      gapWidthMm: g.value!,
      gapDepthMm: d.value!,
      densityKgM3,
      dryMaterialPct,
      weightPerBagKg,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate grout.',
      },
      result: null,
    };
  }
}
