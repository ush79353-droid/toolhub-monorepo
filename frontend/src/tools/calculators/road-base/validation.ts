import { calculateRoadBase, DEFAULT_DENSITY_KG_M3 } from './calculation';
import type {
  RoadBaseFieldErrors,
  RoadBaseInput,
  RoadBaseResult,
} from './types';

export interface RoadBaseValidation {
  isValid: boolean;
  errors: RoadBaseFieldErrors;
  result: RoadBaseResult | null;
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

export function validateRoadBaseInput(input: RoadBaseInput): RoadBaseValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const d = parseNum(input.depthCm);
  const dens = parseNum(input.densityKgM3);
  const comp = parseNum(input.compressionPct);
  const pTon = parseNum(input.pricePerTon);
  const pVol = parseNum(input.pricePerM3);

  if (L.blank || W.blank || d.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RoadBaseFieldErrors = {};
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive length.';
  }
  if (W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive width.';
  }
  if (d.invalid || d.value === null || !(d.value > 0)) {
    errors.depthCm = 'Enter a positive depth.';
  }

  let densityKgM3 = DEFAULT_DENSITY_KG_M3;
  if (!dens.blank) {
    if (dens.invalid || dens.value === null || !(dens.value > 0)) {
      errors.densityKgM3 = 'Enter a positive density.';
    } else densityKgM3 = dens.value;
  }

  let compressionPct = 0;
  if (!comp.blank) {
    if (comp.invalid || comp.value === null || comp.value < 0) {
      errors.compressionPct = 'Enter a non-negative compression %.';
    } else compressionPct = comp.value;
  }

  let pricePerTon: number | null = null;
  let pricePerM3: number | null = null;
  if (input.priceBasis === 'ton') {
    if (!pTon.blank) {
      if (pTon.invalid || pTon.value === null || pTon.value < 0) {
        errors.pricePerTon = 'Enter a non-negative price.';
      } else pricePerTon = pTon.value;
    }
  } else if (!pVol.blank) {
    if (pVol.invalid || pVol.value === null || pVol.value < 0) {
      errors.pricePerM3 = 'Enter a non-negative price.';
    } else pricePerM3 = pVol.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRoadBase({
      lengthM: L.value!,
      widthM: W.value!,
      depthM: d.value! / 100,
      densityKgM3,
      compressionPct,
      priceBasis: input.priceBasis,
      pricePerTon,
      pricePerM3,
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
