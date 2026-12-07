import {
  buildDimsFromPpiResult,
  buildPixelsFromPpiResult,
  buildPpiFromDimsResult,
  buildScreenPpiResult,
  formatNumberForInput,
  inchesToLength,
  lengthToInches,
} from './calculation';
import {
  LENGTH_UNITS,
  PPI_PRESETS,
  type CalcMode,
  type LengthUnit,
  type PpiFieldErrors,
  type PpiInput,
  type PpiPresetId,
  type PpiResult,
} from './types';

const MODES = new Set<CalcMode>([
  'ppi-from-dims',
  'dims-from-ppi',
  'pixels-from-ppi',
  'screen-ppi',
]);
const UNIT_IDS = new Set(LENGTH_UNITS.map((u) => u.id));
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

export function resolvePpi(input: PpiInput): number | null {
  if (input.ppiPreset !== 'custom') {
    const preset = PPI_PRESETS.find((p) => p.id === input.ppiPreset);
    if (preset?.ppi != null) return preset.ppi;
  }
  return parsePositive(input.ppi);
}

export function validatePpiInput(input: PpiInput): PpiFieldErrors {
  const errors: PpiFieldErrors = {};
  if (!MODES.has(input.mode)) errors.form = 'Select a valid calculation mode.';
  if (!UNIT_IDS.has(input.physicalUnit as LengthUnit)) {
    errors.physicalUnit = 'Select a valid length unit.';
  }
  if (!UNIT_IDS.has(input.diagonalUnit as LengthUnit)) {
    errors.diagonalUnit = 'Select a valid diagonal unit.';
  }
  if (!PRESET_IDS.has(input.ppiPreset as PpiPresetId)) {
    errors.form = 'Select a valid PPI preset.';
  }

  if (input.mode === 'ppi-from-dims') {
    if (parsePositiveInt(input.widthPx) == null) {
      errors.widthPx = 'Enter a positive whole-number width in pixels.';
    }
    if (parsePositiveInt(input.heightPx) == null) {
      errors.heightPx = 'Enter a positive whole-number height in pixels.';
    }
    if (parsePositive(input.physicalWidth) == null) {
      errors.physicalWidth = 'Enter a positive physical width.';
    }
    if (parsePositive(input.physicalHeight) == null) {
      errors.physicalHeight = 'Enter a positive physical height.';
    }
  } else if (input.mode === 'dims-from-ppi') {
    if (parsePositiveInt(input.widthPx) == null) {
      errors.widthPx = 'Enter image width in pixels.';
    }
    if (parsePositiveInt(input.heightPx) == null) {
      errors.heightPx = 'Enter image height in pixels.';
    }
    if (resolvePpi(input) == null) {
      errors.ppi = 'Enter a positive PPI value.';
    }
  } else if (input.mode === 'pixels-from-ppi') {
    if (parsePositive(input.physicalWidth) == null) {
      errors.physicalWidth = 'Enter a positive physical width.';
    }
    if (parsePositive(input.physicalHeight) == null) {
      errors.physicalHeight = 'Enter a positive physical height.';
    }
    if (resolvePpi(input) == null) {
      errors.ppi = 'Enter a positive PPI value.';
    }
  } else {
    // screen-ppi
    if (parsePositiveInt(input.widthPx) == null) {
      errors.widthPx = 'Enter horizontal screen resolution.';
    }
    if (parsePositiveInt(input.heightPx) == null) {
      errors.heightPx = 'Enter vertical screen resolution.';
    }
    if (parsePositive(input.diagonal) == null) {
      errors.diagonal = 'Enter a positive screen diagonal.';
    }
  }

  return errors;
}

export function evaluatePpi(input: PpiInput): {
  errors: PpiFieldErrors;
  result: PpiResult | null;
} {
  const errors = validatePpiInput(input);
  if (
    errors.form ||
    errors.widthPx ||
    errors.heightPx ||
    errors.physicalWidth ||
    errors.physicalHeight ||
    errors.ppi ||
    errors.diagonal ||
    errors.physicalUnit ||
    errors.diagonalUnit
  ) {
    return { errors, result: null };
  }

  if (input.mode === 'ppi-from-dims') {
    const widthPx = parsePositiveInt(input.widthPx)!;
    const heightPx = parsePositiveInt(input.heightPx)!;
    const widthIn = lengthToInches(
      parsePositive(input.physicalWidth)!,
      input.physicalUnit,
    );
    const heightIn = lengthToInches(
      parsePositive(input.physicalHeight)!,
      input.physicalUnit,
    );
    return {
      errors,
      result: buildPpiFromDimsResult({
        widthPx,
        heightPx,
        widthIn,
        heightIn,
        mode: input.mode,
      }),
    };
  }

  if (input.mode === 'dims-from-ppi') {
    const widthPx = parsePositiveInt(input.widthPx)!;
    const heightPx = parsePositiveInt(input.heightPx)!;
    const ppi = resolvePpi(input)!;
    return {
      errors,
      result: buildDimsFromPpiResult({
        widthPx,
        heightPx,
        ppi,
        mode: input.mode,
      }),
    };
  }

  if (input.mode === 'pixels-from-ppi') {
    const widthIn = lengthToInches(
      parsePositive(input.physicalWidth)!,
      input.physicalUnit,
    );
    const heightIn = lengthToInches(
      parsePositive(input.physicalHeight)!,
      input.physicalUnit,
    );
    const ppi = resolvePpi(input)!;
    return {
      errors,
      result: buildPixelsFromPpiResult({
        widthIn,
        heightIn,
        ppi,
        mode: input.mode,
      }),
    };
  }

  const widthPx = parsePositiveInt(input.widthPx)!;
  const heightPx = parsePositiveInt(input.heightPx)!;
  const diagonalIn = lengthToInches(
    parsePositive(input.diagonal)!,
    input.diagonalUnit,
  );
  return {
    errors,
    result: buildScreenPpiResult({
      widthPx,
      heightPx,
      diagonalIn,
      mode: input.mode,
    }),
  };
}

export function applyPpiEdit(
  input: PpiInput,
  patch: Partial<PpiInput>,
): PpiInput {
  let next: PpiInput = { ...input, ...patch };

  if (patch.ppiPreset != null && patch.ppiPreset !== 'custom') {
    const preset = PPI_PRESETS.find((p) => p.id === patch.ppiPreset);
    if (preset?.ppi != null) next = { ...next, ppi: String(preset.ppi) };
  }
  if (patch.ppi != null && patch.ppiPreset == null) {
    next = { ...next, ppiPreset: 'custom' };
  }

  const { result } = evaluatePpi(next);
  if (!result) return next;

  if (next.mode === 'ppi-from-dims') {
    return {
      ...next,
      ppi: result.effectivePpi != null
        ? formatNumberForInput(result.effectivePpi)
        : formatNumberForInput(result.ppiX),
      ppiPreset: 'custom',
    };
  }

  if (next.mode === 'dims-from-ppi') {
    return {
      ...next,
      physicalWidth: formatNumberForInput(
        inchesToLength(result.physicalWidthIn, next.physicalUnit),
      ),
      physicalHeight: formatNumberForInput(
        inchesToLength(result.physicalHeightIn, next.physicalUnit),
      ),
      ppi: formatNumberForInput(result.effectivePpi ?? result.ppiX),
    };
  }

  if (next.mode === 'pixels-from-ppi') {
    return {
      ...next,
      widthPx: formatNumberForInput(result.widthPx),
      heightPx: formatNumberForInput(result.heightPx),
    };
  }

  // screen-ppi — sync derived physical sizes for display context
  return {
    ...next,
    physicalWidth: formatNumberForInput(
      inchesToLength(result.physicalWidthIn, next.physicalUnit),
    ),
    physicalHeight: formatNumberForInput(
      inchesToLength(result.physicalHeightIn, next.physicalUnit),
    ),
    ppi: formatNumberForInput(result.screenPpi ?? result.ppiX),
    ppiPreset: 'custom',
  };
}
