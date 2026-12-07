import {
  buildPixelsToPrintResult,
  formatNumberForInput,
  fromInches,
  inchesToPixels,
  requiredPpi,
  toInches,
} from './calculation';
import {
  PPI_PRESETS,
  PRINT_UNITS,
  type CalcMode,
  type PixelsToPrintSizeFieldErrors,
  type PixelsToPrintSizeInput,
  type PixelsToPrintSizeResult,
  type PpiPresetId,
  type PrintUnit,
} from './types';

const MODES = new Set<CalcMode>([
  'pixels-to-print',
  'print-to-ppi',
  'print-to-pixels',
]);
const UNIT_IDS = new Set(PRINT_UNITS.map((u) => u.id));
const PRESET_IDS = new Set(PPI_PRESETS.map((p) => p.id));

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n <= 0) return null;
  return n;
}

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function resolvePpi(input: PixelsToPrintSizeInput): number | null {
  if (input.ppiPreset !== 'custom') {
    const preset = PPI_PRESETS.find((p) => p.id === input.ppiPreset);
    if (preset?.ppi != null) return preset.ppi;
  }
  return parsePositive(input.ppi);
}

export function validatePixelsToPrintInput(
  input: PixelsToPrintSizeInput,
): PixelsToPrintSizeFieldErrors {
  const errors: PixelsToPrintSizeFieldErrors = {};

  if (!MODES.has(input.mode)) errors.form = 'Select a valid calculation mode.';
  if (!UNIT_IDS.has(input.printUnit as PrintUnit)) {
    errors.printUnit = 'Select a valid print unit.';
  }
  if (!PRESET_IDS.has(input.ppiPreset as PpiPresetId)) {
    errors.form = 'Select a valid PPI preset.';
  }

  if (input.mode === 'pixels-to-print') {
    if (parsePositiveInt(input.widthPx) == null) {
      errors.widthPx = 'Enter a positive whole-number width in pixels.';
    }
    if (parsePositiveInt(input.heightPx) == null) {
      errors.heightPx = 'Enter a positive whole-number height in pixels.';
    }
    if (resolvePpi(input) == null) {
      errors.ppi = 'Enter a positive PPI value.';
    }
  } else if (input.mode === 'print-to-ppi') {
    if (parsePositiveInt(input.widthPx) == null) {
      errors.widthPx = 'Enter image width in pixels.';
    }
    if (parsePositiveInt(input.heightPx) == null) {
      errors.heightPx = 'Enter image height in pixels.';
    }
    if (parsePositive(input.printWidth) == null) {
      errors.printWidth = 'Enter desired print width.';
    }
    if (parsePositive(input.printHeight) == null) {
      errors.printHeight = 'Enter desired print height.';
    }
  } else {
    // print-to-pixels
    if (parsePositive(input.printWidth) == null) {
      errors.printWidth = 'Enter desired print width.';
    }
    if (parsePositive(input.printHeight) == null) {
      errors.printHeight = 'Enter desired print height.';
    }
    if (resolvePpi(input) == null) {
      errors.ppi = 'Enter a positive PPI value.';
    }
  }

  return errors;
}

export function evaluatePixelsToPrint(input: PixelsToPrintSizeInput): {
  errors: PixelsToPrintSizeFieldErrors;
  result: PixelsToPrintSizeResult | null;
} {
  const errors = validatePixelsToPrintInput(input);
  if (
    errors.form ||
    errors.widthPx ||
    errors.heightPx ||
    errors.ppi ||
    errors.printWidth ||
    errors.printHeight ||
    errors.printUnit
  ) {
    return { errors, result: null };
  }

  if (input.mode === 'pixels-to-print') {
    const widthPx = parsePositiveInt(input.widthPx)!;
    const heightPx = parsePositiveInt(input.heightPx)!;
    const ppi = resolvePpi(input)!;
    return {
      errors,
      result: buildPixelsToPrintResult({
        widthPx,
        heightPx,
        ppi,
        printUnit: input.printUnit,
        mode: input.mode,
      }),
    };
  }

  if (input.mode === 'print-to-ppi') {
    const widthPx = parsePositiveInt(input.widthPx)!;
    const heightPx = parsePositiveInt(input.heightPx)!;
    const wIn = toInches(parsePositive(input.printWidth)!, input.printUnit);
    const hIn = toInches(parsePositive(input.printHeight)!, input.printUnit);
    const ppiW = requiredPpi(widthPx, wIn);
    const ppiH = requiredPpi(heightPx, hIn);
    if (!Number.isFinite(ppiW) || !Number.isFinite(ppiH)) {
      return {
        errors: { ...errors, form: 'Unable to compute required PPI.' },
        result: null,
      };
    }
    // Use the limiting (minimum) PPI so both sides fit the stated print size.
    const ppi = Math.min(ppiW, ppiH);
    return {
      errors,
      result: buildPixelsToPrintResult({
        widthPx,
        heightPx,
        ppi,
        printUnit: input.printUnit,
        mode: input.mode,
      }),
    };
  }

  // print-to-pixels
  const ppi = resolvePpi(input)!;
  const wIn = toInches(parsePositive(input.printWidth)!, input.printUnit);
  const hIn = toInches(parsePositive(input.printHeight)!, input.printUnit);
  const widthPx = inchesToPixels(wIn, ppi);
  const heightPx = inchesToPixels(hIn, ppi);
  if (!Number.isFinite(widthPx) || !Number.isFinite(heightPx)) {
    return {
      errors: { ...errors, form: 'Unable to compute required pixels.' },
      result: null,
    };
  }

  return {
    errors,
    result: buildPixelsToPrintResult({
      widthPx: Math.round(widthPx),
      heightPx: Math.round(heightPx),
      ppi,
      printUnit: input.printUnit,
      mode: input.mode,
    }),
  };
}

/** Sync dependent display fields after an edit without overwriting the source. */
export function applyPixelsToPrintEdit(
  input: PixelsToPrintSizeInput,
  patch: Partial<PixelsToPrintSizeInput>,
): PixelsToPrintSizeInput {
  let next: PixelsToPrintSizeInput = { ...input, ...patch };

  if (patch.ppiPreset != null && patch.ppiPreset !== 'custom') {
    const preset = PPI_PRESETS.find((p) => p.id === patch.ppiPreset);
    if (preset?.ppi != null) {
      next = { ...next, ppi: String(preset.ppi) };
    }
  }
  if (patch.ppi != null && patch.ppiPreset == null) {
    next = { ...next, ppiPreset: 'custom' };
  }

  const { result } = evaluatePixelsToPrint(next);
  if (!result) return next;

  if (next.mode === 'pixels-to-print') {
    return {
      ...next,
      printWidth: formatNumberForInput(
        fromInches(result.printWidthIn, next.printUnit),
      ),
      printHeight: formatNumberForInput(
        fromInches(result.printHeightIn, next.printUnit),
      ),
      ppi: formatNumberForInput(result.ppi),
    };
  }

  if (next.mode === 'print-to-ppi') {
    return {
      ...next,
      ppi: formatNumberForInput(result.ppi),
      ppiPreset: 'custom',
      // Keep user print dims; refresh implied print from limiting PPI if needed
      printWidth: next.printWidth,
      printHeight: next.printHeight,
    };
  }

  // print-to-pixels
  return {
    ...next,
    widthPx: formatNumberForInput(result.widthPx),
    heightPx: formatNumberForInput(result.heightPx),
  };
}

/** Recompute print fields when only the output unit changes (same inches). */
export function convertPrintUnit(
  input: PixelsToPrintSizeInput,
  printUnit: PrintUnit,
): PixelsToPrintSizeInput {
  const w = parsePositive(input.printWidth);
  const h = parsePositive(input.printHeight);
  if (w == null || h == null) {
    return { ...input, printUnit };
  }
  const wIn = toInches(w, input.printUnit);
  const hIn = toInches(h, input.printUnit);
  return {
    ...input,
    printUnit,
    printWidth: formatNumberForInput(fromInches(wIn, printUnit)),
    printHeight: formatNumberForInput(fromInches(hIn, printUnit)),
  };
}
