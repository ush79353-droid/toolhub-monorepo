import {
  buildImageRatioResult,
  formatNumberForInput,
  heightFromPresetRatio,
  resolvePresetRatio,
  solveResize,
  widthFromPresetRatio,
} from './calculation';
import {
  RATIO_PRESETS,
  type DriveField,
  type ImageRatioFieldErrors,
  type ImageRatioInput,
  type ImageRatioResult,
  type RatioPresetId,
} from './types';

const PRESET_IDS = new Set(RATIO_PRESETS.map((p) => p.id));
const DRIVES = new Set<DriveField>(['w2', 'h2', 'pct']);

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

/** Percentage may be negative, but not ≤ -100 (would non-positive size). */
function parsePercent(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '').replace(/%$/, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= -100) return null;
  return n;
}

export function validateImageRatioInput(
  input: ImageRatioInput,
): ImageRatioFieldErrors {
  const errors: ImageRatioFieldErrors = {};

  if (!PRESET_IDS.has(input.presetId as RatioPresetId)) {
    errors.form = 'Select a valid image ratio preset.';
  }
  if (!DRIVES.has(input.drive)) {
    errors.form = 'Invalid drive field.';
  }

  if (input.presetId === 'custom') {
    if (parsePositive(input.customRatioW) == null) {
      errors.customRatioW = 'Enter a positive ratio width.';
    }
    if (parsePositive(input.customRatioH) == null) {
      errors.customRatioH = 'Enter a positive ratio height.';
    }
  }

  if (parsePositive(input.w1) == null) {
    errors.w1 = 'Enter a positive original width (W1).';
  }
  if (parsePositive(input.h1) == null) {
    errors.h1 = 'Enter a positive original height (H1).';
  }

  if (input.drive === 'w2' && parsePositive(input.w2) == null) {
    errors.w2 = 'Enter a positive new width (W2).';
  }
  if (input.drive === 'h2' && parsePositive(input.h2) == null) {
    errors.h2 = 'Enter a positive new height (H2).';
  }
  if (input.drive === 'pct' && parsePercent(input.pct) == null) {
    errors.pct =
      'Enter a percentage greater than -100 (e.g. -20 or 50).';
  }

  return errors;
}

export function evaluateImageRatio(input: ImageRatioInput): {
  errors: ImageRatioFieldErrors;
  result: ImageRatioResult | null;
} {
  const errors = validateImageRatioInput(input);
  if (
    errors.form ||
    errors.customRatioW ||
    errors.customRatioH ||
    errors.w1 ||
    errors.h1 ||
    errors.w2 ||
    errors.h2 ||
    errors.pct
  ) {
    return { errors, result: null };
  }

  const w1 = parsePositive(input.w1)!;
  const h1 = parsePositive(input.h1)!;
  const preset = resolvePresetRatio(
    input.presetId,
    parsePositive(input.customRatioW),
    parsePositive(input.customRatioH),
  );
  if (!preset) {
    return {
      errors: { ...errors, form: 'Unable to resolve image ratio.' },
      result: null,
    };
  }

  const solved = solveResize({
    w1,
    h1,
    drive: input.drive,
    w2: parsePositive(input.w2),
    h2: parsePositive(input.h2),
    pct: parsePercent(input.pct),
  });

  if (!solved) {
    return {
      errors: { ...errors, form: 'Unable to solve resize dimensions.' },
      result: null,
    };
  }

  return {
    errors,
    result: buildImageRatioResult({
      w1,
      h1,
      w2: solved.w2,
      h2: solved.h2,
      drive: input.drive,
      presetLabel: preset.label,
    }),
  };
}

/**
 * Apply a field edit and recompute dependent W2/H2/A strings without loops.
 * Preset / original-side edits keep the current drive and re-solve.
 */
export function applyImageRatioEdit(
  input: ImageRatioInput,
  patch: Partial<ImageRatioInput> & { drive?: DriveField },
): ImageRatioInput {
  let next: ImageRatioInput = { ...input, ...patch };

  // Preset change: sync H1 from W1 (or W1 from H1) to the selected ratio.
  if (patch.presetId != null || patch.customRatioW != null || patch.customRatioH != null) {
    const preset = resolvePresetRatio(
      next.presetId,
      parsePositive(next.customRatioW),
      parsePositive(next.customRatioH),
    );
    if (preset) {
      const w1 = parsePositive(next.w1);
      const h1 = parsePositive(next.h1);
      if (w1 != null) {
        next = {
          ...next,
          h1: formatNumberForInput(
            heightFromPresetRatio(w1, preset.width, preset.height),
          ),
        };
      } else if (h1 != null) {
        next = {
          ...next,
          w1: formatNumberForInput(
            widthFromPresetRatio(h1, preset.width, preset.height),
          ),
        };
      }
    }
  }

  // Original dimension change with preset (non-custom): keep ratio on the other side.
  if (
    (patch.w1 != null || patch.h1 != null) &&
    next.presetId !== 'custom' &&
    patch.presetId == null
  ) {
    const preset = resolvePresetRatio(next.presetId, null, null);
    if (preset) {
      if (patch.w1 != null) {
        const w1 = parsePositive(next.w1);
        if (w1 != null) {
          next = {
            ...next,
            h1: formatNumberForInput(
              heightFromPresetRatio(w1, preset.width, preset.height),
            ),
          };
        }
      } else if (patch.h1 != null) {
        const h1 = parsePositive(next.h1);
        if (h1 != null) {
          next = {
            ...next,
            w1: formatNumberForInput(
              widthFromPresetRatio(h1, preset.width, preset.height),
            ),
          };
        }
      }
    }
  }

  if (patch.w2 != null) next = { ...next, drive: 'w2' };
  if (patch.h2 != null) next = { ...next, drive: 'h2' };
  if (patch.pct != null) next = { ...next, drive: 'pct' };
  if (patch.drive != null) next = { ...next, drive: patch.drive };

  const w1 = parsePositive(next.w1);
  const h1 = parsePositive(next.h1);
  if (w1 == null || h1 == null) return next;

  const solved = solveResize({
    w1,
    h1,
    drive: next.drive,
    w2: parsePositive(next.w2),
    h2: parsePositive(next.h2),
    pct: parsePercent(next.pct),
  });

  if (!solved) return next;

  return {
    ...next,
    w2: formatNumberForInput(solved.w2),
    h2: formatNumberForInput(solved.h2),
    pct: formatNumberForInput(solved.pct),
  };
}
