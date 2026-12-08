import { simplifyAspectRatio } from '@/tools/calculators/aspect-ratio/calculation';
import {
  buildScreenSizeResult,
  formatNumberForInput,
  fromInches,
  heightFromDiagonalAndWidth,
  resolveAspect,
  resolveCurvatureRadiusMm,
  screenDiagonal,
  screenHeightFromDiagonal,
  screenWidthFromDiagonal,
  toInches,
  widthFromDiagonalAndHeight,
} from './calculation';
import {
  ASPECT_PRESETS,
  CURVATURE_PRESETS,
  type AspectPresetId,
  type CalcMode,
  type CurvaturePresetId,
  type ScreenSizeFieldErrors,
  type ScreenSizeInput,
  type ScreenSizeResult,
  type ScreenType,
} from './types';

const ASPECT_IDS = new Set(ASPECT_PRESETS.map((p) => p.id));
const CURVE_IDS = new Set(CURVATURE_PRESETS.map((p) => p.id));
const MODES = new Set<CalcMode>([
  'diagonal-ar',
  'width-height',
  'diagonal-side',
]);
const TYPES = new Set<ScreenType>(['flat', 'curved']);

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function validateScreenSizeInput(
  input: ScreenSizeInput,
): ScreenSizeFieldErrors {
  const errors: ScreenSizeFieldErrors = {};

  if (!ASPECT_IDS.has(input.aspectPreset as AspectPresetId)) {
    errors.form = 'Select a valid aspect ratio.';
  }
  if (!MODES.has(input.mode)) {
    errors.form = 'Select a valid calculation mode.';
  }
  if (!TYPES.has(input.screenType)) {
    errors.form = 'Select flat or curved.';
  }
  if (!CURVE_IDS.has(input.curvaturePreset as CurvaturePresetId)) {
    errors.form = 'Select a valid curvature preset.';
  }

  if (input.aspectPreset === 'custom') {
    if (parsePositive(input.customAspectA) == null) {
      errors.customAspectA = 'Enter aspect width part.';
    }
    if (parsePositive(input.customAspectB) == null) {
      errors.customAspectB = 'Enter aspect height part.';
    }
  }

  if (input.mode === 'diagonal-ar') {
    if (parsePositive(input.diagonal) == null) {
      errors.diagonal = 'Enter a positive screen diagonal.';
    }
  } else if (input.mode === 'width-height') {
    if (parsePositive(input.width) == null) {
      errors.width = 'Enter a positive width.';
    }
    if (parsePositive(input.height) == null) {
      errors.height = 'Enter a positive height.';
    }
  } else {
    if (parsePositive(input.diagonal) == null) {
      errors.diagonal = 'Enter a positive screen diagonal.';
    }
    if (input.sideDrive === 'width') {
      if (parsePositive(input.width) == null) {
        errors.width = 'Enter a positive width.';
      }
    } else if (parsePositive(input.height) == null) {
      errors.height = 'Enter a positive height.';
    }
  }

  if (input.screenType === 'curved') {
    const r = resolveCurvatureRadiusMm(
      input.curvaturePreset,
      parsePositive(input.curvatureRadiusMm),
    );
    if (r == null) {
      errors.curvatureRadiusMm = 'Enter a positive curvature radius (mm).';
    }
  }

  return errors;
}

function resolveDimsInches(input: ScreenSizeInput): {
  diagonalIn: number;
  widthIn: number;
  heightIn: number;
  aspectA: number;
  aspectB: number;
  aspectLabel: string;
  aspectUse: string;
} | null {
  if (input.mode === 'diagonal-ar') {
    const aspect = resolveAspect(
      input.aspectPreset,
      parsePositive(input.customAspectA),
      parsePositive(input.customAspectB),
    );
    if (!aspect) return null;
    const d = parsePositive(input.diagonal);
    if (d == null) return null;
    const diagonalIn = toInches(d, input.diagonalUnit);
    const widthIn = screenWidthFromDiagonal(diagonalIn, aspect.a, aspect.b);
    const heightIn = screenHeightFromDiagonal(diagonalIn, aspect.a, aspect.b);
    if (!(widthIn > 0) || !(heightIn > 0)) return null;
    return {
      diagonalIn,
      widthIn,
      heightIn,
      aspectA: aspect.a,
      aspectB: aspect.b,
      aspectLabel: aspect.label,
      aspectUse: aspect.use,
    };
  }

  if (input.mode === 'width-height') {
    const w = parsePositive(input.width);
    const h = parsePositive(input.height);
    if (w == null || h == null) return null;
    const widthIn = toInches(w, input.sizeUnit);
    const heightIn = toInches(h, input.sizeUnit);
    const diagonalIn = screenDiagonal(widthIn, heightIn);
    if (!(diagonalIn > 0)) return null;
    const measured = simplifyAspectRatio(widthIn, heightIn);
    return {
      diagonalIn,
      widthIn,
      heightIn,
      aspectA: measured.arWidth,
      aspectB: measured.arHeight,
      aspectLabel: measured.ratioLabel,
      aspectUse: 'From width × height',
    };
  }

  // diagonal + one side
  const d = parsePositive(input.diagonal);
  if (d == null) return null;
  const diagonalIn = toInches(d, input.diagonalUnit);
  if (input.sideDrive === 'width') {
    const w = parsePositive(input.width);
    if (w == null) return null;
    const widthIn = toInches(w, input.sizeUnit);
    const heightIn = heightFromDiagonalAndWidth(diagonalIn, widthIn);
    if (!(heightIn > 0)) return null;
    const measured = simplifyAspectRatio(widthIn, heightIn);
    return {
      diagonalIn,
      widthIn,
      heightIn,
      aspectA: measured.arWidth,
      aspectB: measured.arHeight,
      aspectLabel: measured.ratioLabel,
      aspectUse: 'From diagonal + width',
    };
  }
  const h = parsePositive(input.height);
  if (h == null) return null;
  const heightIn = toInches(h, input.sizeUnit);
  const widthIn = widthFromDiagonalAndHeight(diagonalIn, heightIn);
  if (!(widthIn > 0)) return null;
  const measured = simplifyAspectRatio(widthIn, heightIn);
  return {
    diagonalIn,
    widthIn,
    heightIn,
    aspectA: measured.arWidth,
    aspectB: measured.arHeight,
    aspectLabel: measured.ratioLabel,
    aspectUse: 'From diagonal + height',
  };
}

export function evaluateScreenSize(input: ScreenSizeInput): {
  errors: ScreenSizeFieldErrors;
  result: ScreenSizeResult | null;
} {
  const errors = validateScreenSizeInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const dims = resolveDimsInches(input);
  if (!dims) {
    return {
      errors: {
        form:
          input.mode === 'diagonal-side'
            ? 'Side must be shorter than the diagonal.'
            : 'Unable to resolve screen dimensions.',
      },
      result: null,
    };
  }

  let curvatureRadiusMm: number | null = null;
  if (input.screenType === 'curved') {
    curvatureRadiusMm = resolveCurvatureRadiusMm(
      input.curvaturePreset,
      parsePositive(input.curvatureRadiusMm),
    );
    if (curvatureRadiusMm == null) {
      return {
        errors: { curvatureRadiusMm: 'Enter a positive curvature radius.' },
        result: null,
      };
    }
    // Chord cannot exceed diameter
    const rIn = curvatureRadiusMm / 25.4;
    if (dims.widthIn > 2 * rIn) {
      return {
        errors: {
          form: 'Screen width exceeds the curvature diameter — increase R or reduce width.',
        },
        result: null,
      };
    }
  }

  const result = buildScreenSizeResult({
    aspectA: dims.aspectA,
    aspectB: dims.aspectB,
    aspectLabel: dims.aspectLabel,
    aspectUse: dims.aspectUse,
    screenType: input.screenType,
    mode: input.mode,
    diagonalIn: dims.diagonalIn,
    widthIn: dims.widthIn,
    heightIn: dims.heightIn,
    curvatureRadiusMm,
  });

  if (
    !Number.isFinite(result.diagonalIn) ||
    !Number.isFinite(result.areaIn2)
  ) {
    return {
      errors: { form: 'Calculation produced a non-finite result.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function applyScreenSizeEdit(
  prev: ScreenSizeInput,
  patch: Partial<ScreenSizeInput>,
): ScreenSizeInput {
  const next: ScreenSizeInput = { ...prev, ...patch };

  if (patch.aspectPreset && patch.aspectPreset !== 'custom') {
    const preset = ASPECT_PRESETS.find((p) => p.id === patch.aspectPreset);
    if (preset) {
      next.customAspectA = String(preset.a);
      next.customAspectB = String(preset.b);
    }
  }

  if (patch.curvaturePreset && patch.curvaturePreset !== 'custom') {
    const preset = CURVATURE_PRESETS.find((p) => p.id === patch.curvaturePreset);
    if (preset?.radiusMm != null) {
      next.curvatureRadiusMm = String(preset.radiusMm);
    }
  }

  const sizeTouch =
    patch.diagonal != null ||
    patch.width != null ||
    patch.height != null ||
    patch.diagonalUnit != null ||
    patch.sizeUnit != null ||
    patch.mode != null ||
    patch.sideDrive != null ||
    patch.aspectPreset != null ||
    patch.customAspectA != null ||
    patch.customAspectB != null;

  if (sizeTouch && next.mode === 'diagonal-ar') {
    const aspect = resolveAspect(
      next.aspectPreset,
      parsePositive(next.customAspectA),
      parsePositive(next.customAspectB),
    );
    const d = parsePositive(next.diagonal);
    if (aspect && d != null) {
      const diagonalIn = toInches(d, next.diagonalUnit);
      const widthIn = screenWidthFromDiagonal(diagonalIn, aspect.a, aspect.b);
      const heightIn = screenHeightFromDiagonal(
        diagonalIn,
        aspect.a,
        aspect.b,
      );
      next.width = formatNumberForInput(fromInches(widthIn, next.sizeUnit));
      next.height = formatNumberForInput(fromInches(heightIn, next.sizeUnit));
    }
  }

  if (sizeTouch && next.mode === 'width-height') {
    const w = parsePositive(next.width);
    const h = parsePositive(next.height);
    if (w != null && h != null) {
      const widthIn = toInches(w, next.sizeUnit);
      const heightIn = toInches(h, next.sizeUnit);
      const diagonalIn = screenDiagonal(widthIn, heightIn);
      next.diagonal = formatNumberForInput(
        fromInches(diagonalIn, next.diagonalUnit),
      );
      next.aspectPreset = 'custom';
      next.customAspectA = formatNumberForInput(widthIn, 6);
      next.customAspectB = formatNumberForInput(heightIn, 6);
    }
  }

  if (sizeTouch && next.mode === 'diagonal-side') {
    const d = parsePositive(next.diagonal);
    if (d != null) {
      const diagonalIn = toInches(d, next.diagonalUnit);
      if (next.sideDrive === 'width') {
        const w = parsePositive(next.width);
        if (w != null) {
          const widthIn = toInches(w, next.sizeUnit);
          const heightIn = heightFromDiagonalAndWidth(diagonalIn, widthIn);
          if (Number.isFinite(heightIn)) {
            next.height = formatNumberForInput(
              fromInches(heightIn, next.sizeUnit),
            );
          }
        }
      } else {
        const h = parsePositive(next.height);
        if (h != null) {
          const heightIn = toInches(h, next.sizeUnit);
          const widthIn = widthFromDiagonalAndHeight(diagonalIn, heightIn);
          if (Number.isFinite(widthIn)) {
            next.width = formatNumberForInput(
              fromInches(widthIn, next.sizeUnit),
            );
          }
        }
      }
    }
  }

  // When aspect changes in diagonal-ar, already synced above.
  // Keep W/H linked when user edits one side in diagonal-ar via aspect helpers for display consistency
  if (
    next.mode === 'diagonal-ar' &&
    (patch.width != null || patch.height != null) &&
    patch.diagonal == null
  ) {
    // User shouldn't drive W/H in this mode (read-only in UI); ignore silent overwrite
  }

  // Unit change for size: convert displayed W/H from previous unit
  if (patch.sizeUnit && prev.sizeUnit !== patch.sizeUnit) {
    const w = parsePositive(prev.width);
    const h = parsePositive(prev.height);
    if (w != null) {
      const inches = toInches(w, prev.sizeUnit);
      next.width = formatNumberForInput(fromInches(inches, next.sizeUnit));
    }
    if (h != null) {
      const inches = toInches(h, prev.sizeUnit);
      next.height = formatNumberForInput(fromInches(inches, next.sizeUnit));
    }
  }

  if (patch.diagonalUnit && prev.diagonalUnit !== patch.diagonalUnit) {
    const d = parsePositive(prev.diagonal);
    if (d != null) {
      const inches = toInches(d, prev.diagonalUnit);
      next.diagonal = formatNumberForInput(
        fromInches(inches, next.diagonalUnit),
      );
    }
  }

  return next;
}
