import { calculateLogWeight } from './calculation';
import {
  WOOD_SPECIES,
  type LogWeightFieldErrors,
  type LogWeightInput,
  type LogWeightResult,
} from './types';

export interface LogWeightValidation {
  isValid: boolean;
  errors: LogWeightFieldErrors;
  result: LogWeightResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateLogWeightInput(
  input: LogWeightInput,
): LogWeightValidation {
  const length = parseNum(input.lengthM);
  const ds = parseNum(input.diameterSmallCm);
  const dl = parseNum(input.diameterLargeCm);
  const dm = parseNum(input.diameterMidCm);
  const bt = parseNum(input.boardThicknessCm);
  const bw = parseNum(input.boardWidthCm);
  const qty = parseNum(input.quantity);
  const sw = parseNum(input.stackWidthM);
  const sh = parseNum(input.stackHeightM);
  const dens = parseNum(input.densityKgM3);

  const blankCore =
    input.shape === 'log'
      ? length.blank && ds.blank && dl.blank
      : length.blank && bt.blank && bw.blank;
  if (blankCore) return { isValid: false, errors: {}, result: null };

  const errors: LogWeightFieldErrors = {};
  const pos = (
    key: keyof LogWeightInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ): number | null => {
    if (parsed.blank) {
      errors[key] = `Enter ${label}.`;
      return null;
    }
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const lengthM = pos('lengthM', length, 'length');
  let diameterSmallCm: number | null = null;
  let diameterLargeCm: number | null = null;
  let diameterMidCm: number | null = null;
  let boardThicknessCm: number | null = null;
  let boardWidthCm: number | null = null;

  if (input.shape === 'log') {
    diameterSmallCm = pos('diameterSmallCm', ds, 'small-end diameter');
    diameterLargeCm = pos('diameterLargeCm', dl, 'large-end diameter');
    if (!dm.blank) {
      if (dm.invalid || dm.value === null || !(dm.value > 0)) {
        errors.diameterMidCm = 'Enter a positive mid diameter.';
      } else diameterMidCm = dm.value;
    }
  } else {
    boardThicknessCm = pos('boardThicknessCm', bt, 'thickness');
    boardWidthCm = pos('boardWidthCm', bw, 'width');
  }

  const species = WOOD_SPECIES.find((s) => s.id === input.speciesId);
  let densityKgM3: number | null = null;
  if (input.speciesId === 'custom' || !species || species.densityKgM3 === null) {
    densityKgM3 = pos('densityKgM3', dens, 'density');
  } else {
    densityKgM3 = species.densityKgM3;
  }

  let quantity: number | null = null;
  let stackWidthM: number | null = null;
  let stackHeightM: number | null = null;
  if (input.quantityMode === 'count') {
    quantity = pos('quantity', qty, 'quantity');
  } else {
    stackWidthM = pos('stackWidthM', sw, 'stack width');
    stackHeightM = pos('stackHeightM', sh, 'stack height');
  }

  if (Object.keys(errors).length > 0 || lengthM === null || densityKgM3 === null) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateLogWeight({
      densityKgM3,
      shape: input.shape,
      diameterSmallCm,
      diameterLargeCm,
      diameterMidCm,
      lengthM,
      boardThicknessCm,
      boardWidthCm,
      quantityMode: input.quantityMode,
      quantity,
      stackWidthM,
      stackHeightM,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate log weight.',
      },
      result: null,
    };
  }
}
