import { calculateTileRequirements } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type TileFieldErrors,
  type TileInput,
  type TileResult,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseNumber(
  raw: string,
  label: string,
  opts: { required: boolean; allowNegative?: boolean },
):
  | { ok: true; value: number | null }
  | { ok: false; error: string } {
  if (!isFilled(raw)) {
    if (opts.required) return { ok: false, error: `${label} is required.` };
    return { ok: true, value: null };
  }
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw.trim())) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  if (!opts.allowNegative && n < 0) {
    return { ok: false, error: `${label} cannot be negative.` };
  }
  return { ok: true, value: n };
}

function wastagePercent(input: TileInput): number {
  if (input.wastagePreset === 'custom') {
    return Number(input.wastageCustom.trim());
  }
  return Number(input.wastagePreset);
}

export function evaluateTile(input: TileInput): {
  errors: TileFieldErrors;
  result: TileResult | null;
  incomplete: boolean;
} {
  const requiredEmpty =
    !isFilled(input.tileLength) &&
    !isFilled(input.tileWidth) &&
    (input.areaMode === 'dimensions'
      ? !isFilled(input.surfaceLength) && !isFilled(input.surfaceWidth)
      : !isFilled(input.totalArea));
  if (requiredEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: TileFieldErrors = {};

  const tl = parseNumber(input.tileLength, 'Tile length', { required: true });
  if (!tl.ok) errors.tileLength = tl.error;
  else if (tl.value != null && !(tl.value > 0)) {
    errors.tileLength = 'Tile length must be greater than zero.';
  }

  const tw = parseNumber(input.tileWidth, 'Tile width', { required: true });
  if (!tw.ok) errors.tileWidth = tw.error;
  else if (tw.value != null && !(tw.value > 0)) {
    errors.tileWidth = 'Tile width must be greater than zero.';
  }

  if (input.areaMode === 'dimensions') {
    const sl = parseNumber(input.surfaceLength, 'Surface length', {
      required: true,
    });
    if (!sl.ok) errors.surfaceLength = sl.error;
    else if (sl.value != null && !(sl.value > 0)) {
      errors.surfaceLength = 'Surface length must be greater than zero.';
    }
    const sw = parseNumber(input.surfaceWidth, 'Surface width', {
      required: true,
    });
    if (!sw.ok) errors.surfaceWidth = sw.error;
    else if (sw.value != null && !(sw.value > 0)) {
      errors.surfaceWidth = 'Surface width must be greater than zero.';
    }
  } else {
    const ta = parseNumber(input.totalArea, 'Total area', { required: true });
    if (!ta.ok) errors.totalArea = ta.error;
    else if (ta.value != null && !(ta.value > 0)) {
      errors.totalArea = 'Total area must be greater than zero.';
    }
  }

  const gap = parseNumber(input.gap, 'Gap size', {
    required: true,
    allowNegative: true,
  });
  if (!gap.ok) errors.gap = gap.error;

  let waste = 0;
  if (input.wastagePreset === 'custom') {
    const w = parseNumber(input.wastageCustom, 'Wastage', { required: true });
    if (!w.ok) errors.wastage = w.error;
    else if (w.value != null && (w.value < 0 || w.value > 100)) {
      errors.wastage = 'Wastage must be between 0 and 100%.';
    } else {
      waste = w.value ?? 0;
    }
  } else {
    waste = wastagePercent(input);
  }

  let tilesPerBox: number | null = null;
  if (isFilled(input.boxSize)) {
    const b = parseNumber(input.boxSize, 'Box size', { required: true });
    if (!b.ok) errors.boxSize = b.error;
    else if (b.value != null) {
      if (!Number.isInteger(b.value) || !(b.value > 0)) {
        errors.boxSize = 'Tiles per box must be a positive whole number.';
      } else {
        tilesPerBox = b.value;
      }
    }
  }

  let price: number | null = null;
  if (isFilled(input.price)) {
    const p = parseNumber(input.price, 'Price', { required: true });
    if (!p.ok) errors.price = p.error;
    else if (p.value != null && p.value < 0) {
      errors.price = 'Price cannot be negative.';
    } else {
      price = p.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  try {
    const result = calculateTileRequirements({
      tileLength: tl.ok && tl.value != null ? tl.value : 0,
      tileLengthUnit: input.tileLengthUnit,
      tileWidth: tw.ok && tw.value != null ? tw.value : 0,
      tileWidthUnit: input.tileWidthUnit,
      areaMode: input.areaMode,
      surfaceLength: Number(input.surfaceLength),
      surfaceLengthUnit: input.surfaceLengthUnit,
      surfaceWidth: Number(input.surfaceWidth),
      surfaceWidthUnit: input.surfaceWidthUnit,
      totalArea: Number(input.totalArea),
      totalAreaUnit: input.totalAreaUnit,
      gap: gap.ok && gap.value != null ? gap.value : 0,
      gapUnit: input.gapUnit,
      wastagePercent: waste,
      tilesPerBox,
      price,
      priceMethod: input.priceMethod,
      currency: input.currency,
      layoutPattern: input.layoutPattern,
      includeLayout: input.showAdvanced,
    });
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetTileCalculator(): TileInput {
  return createDefaultInput();
}

export function clearTileCalculator(): TileInput {
  return createBlankInput();
}
