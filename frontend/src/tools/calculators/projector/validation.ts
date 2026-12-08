import {
  areaIn2ToFt2,
  buildProjectorResult,
  formatNumberForInput,
  fromInches,
  heightFromWidth,
  idealAngleForStandard,
  imageWidthFromThrow,
  resolveAspect,
  resolveResolution,
  screenArea,
  screenDiagonal,
  screenHeightFromDiagonal,
  screenWidthFromDiagonal,
  throwDistance,
  throwRatio,
  toInches,
  widthFromHeight,
} from './calculation';
import {
  ASPECT_PRESETS,
  RESOLUTION_PRESETS,
  type AspectPresetId,
  type ProjectorFieldErrors,
  type ProjectorInput,
  type ProjectorResult,
  type ResolutionPresetId,
  type ScreenDrive,
  type ThrowDrive,
  type ViewingStandard,
} from './types';

const ASPECT_IDS = new Set(ASPECT_PRESETS.map((p) => p.id));
const RES_IDS = new Set(RESOLUTION_PRESETS.map((p) => p.id));
const DRIVES = new Set<ScreenDrive>(['diagonal', 'width', 'height']);
const THROW_DRIVES = new Set<ThrowDrive>(['ratio', 'distance', 'width']);
const STANDARDS = new Set<ViewingStandard>(['thx', 'smpte', 'custom']);

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function parseNonNeg(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n <= 0) return null;
  return n;
}

export function validateProjectorInput(
  input: ProjectorInput,
): ProjectorFieldErrors {
  const errors: ProjectorFieldErrors = {};

  if (!ASPECT_IDS.has(input.aspectPreset as AspectPresetId)) {
    errors.form = 'Select a valid aspect ratio.';
  }
  if (!RES_IDS.has(input.resolutionPreset as ResolutionPresetId)) {
    errors.form = 'Select a valid resolution.';
  }
  if (!DRIVES.has(input.screenDrive)) {
    errors.form = 'Select how screen size is driven.';
  }
  if (!THROW_DRIVES.has(input.throwDrive)) {
    errors.form = 'Select how throw is driven.';
  }
  if (!STANDARDS.has(input.viewingStandard)) {
    errors.form = 'Select a viewing-distance standard.';
  }

  if (input.resolutionPreset === 'custom') {
    if (parsePositiveInt(input.customWidthPx) == null) {
      errors.customWidthPx = 'Enter horizontal pixels.';
    }
    if (parsePositiveInt(input.customHeightPx) == null) {
      errors.customHeightPx = 'Enter vertical pixels.';
    }
  }

  if (input.aspectPreset === 'custom') {
    if (parsePositive(input.customAspectA) == null) {
      errors.customAspectA = 'Enter aspect width part.';
    }
    if (parsePositive(input.customAspectB) == null) {
      errors.customAspectB = 'Enter aspect height part.';
    }
  }

  if (input.screenDrive === 'diagonal') {
    if (parsePositive(input.diagonal) == null) {
      errors.diagonal = 'Enter a positive screen diagonal.';
    }
  } else if (input.screenDrive === 'width') {
    if (parsePositive(input.width) == null) {
      errors.width = 'Enter a positive screen width.';
    }
  } else if (parsePositive(input.height) == null) {
    errors.height = 'Enter a positive screen height.';
  }

  if (input.viewingStandard === 'custom') {
    const a = parsePositive(input.customViewAngleDeg);
    if (a == null || a >= 180) {
      errors.customViewAngleDeg =
        'Enter a viewing angle between 0° and 180°.';
    }
  }

  if (parsePositive(input.lumens) == null) {
    errors.lumens = 'Enter projector brightness in ANSI lumens.';
  }
  if (parsePositive(input.screenGain) == null) {
    errors.screenGain = 'Enter a positive screen gain.';
  }
  if (input.desiredFl.trim() && parsePositive(input.desiredFl) == null) {
    errors.desiredFl = 'Enter a positive target brightness in fL.';
  }

  const ratio = parsePositive(input.throwRatio);
  const dist = parsePositive(input.throwDistance);
  const tw = parsePositive(input.throwWidth);

  if (input.throwDrive === 'ratio') {
    if (ratio == null) errors.throwRatio = 'Enter a positive throw ratio.';
    // Need width: prefer throw width field, else screen width must resolve later
  } else if (input.throwDrive === 'distance') {
    if (dist == null) {
      errors.throwDistance = 'Enter projector-to-screen distance.';
    }
  } else if (tw == null) {
    errors.throwWidth = 'Enter projected image width.';
  }

  // For throw, need two of three when solving the third — validate pairs.
  if (input.throwDrive === 'ratio' && ratio != null) {
    // width from screen or throwWidth
  } else if (input.throwDrive === 'distance' && dist != null) {
    if (ratio == null && tw == null) {
      // will use screen width
    }
  } else if (input.throwDrive === 'width' && tw != null) {
    if (ratio == null && dist == null) {
      errors.throwRatio = 'Enter throw ratio or distance with image width.';
    }
  }

  const offset = parseNonNeg(input.offsetPct);
  if (offset == null) {
    errors.offsetPct = 'Enter offset as a percentage (0 or greater).';
  }
  if (input.lensShiftPct.trim()) {
    const ls = Number(input.lensShiftPct.trim().replace(/,/g, ''));
    if (!Number.isFinite(ls)) {
      errors.lensShiftPct = 'Enter a numeric lens-shift percentage.';
    }
  }

  return errors;
}

function resolveScreenInches(input: ProjectorInput): {
  widthIn: number;
  heightIn: number;
  diagonalIn: number;
  aspectA: number;
  aspectB: number;
  aspectLabel: string;
} | null {
  const aspect = resolveAspect(
    input.aspectPreset,
    parsePositive(input.customAspectA),
    parsePositive(input.customAspectB),
  );
  if (!aspect) return null;

  let widthIn = NaN;
  let heightIn = NaN;
  let diagonalIn = NaN;

  if (input.screenDrive === 'diagonal') {
    const d = parsePositive(input.diagonal);
    if (d == null) return null;
    diagonalIn = toInches(d, input.diagonalUnit);
    widthIn = screenWidthFromDiagonal(diagonalIn, aspect.a, aspect.b);
    heightIn = screenHeightFromDiagonal(diagonalIn, aspect.a, aspect.b);
  } else if (input.screenDrive === 'width') {
    const w = parsePositive(input.width);
    if (w == null) return null;
    widthIn = toInches(w, input.sizeUnit);
    heightIn = heightFromWidth(widthIn, aspect.a, aspect.b);
    diagonalIn = screenDiagonal(widthIn, heightIn);
  } else {
    const h = parsePositive(input.height);
    if (h == null) return null;
    heightIn = toInches(h, input.sizeUnit);
    widthIn = widthFromHeight(heightIn, aspect.a, aspect.b);
    diagonalIn = screenDiagonal(widthIn, heightIn);
  }

  if (
    !(widthIn > 0) ||
    !(heightIn > 0) ||
    !(diagonalIn > 0) ||
    !Number.isFinite(widthIn) ||
    !Number.isFinite(heightIn) ||
    !Number.isFinite(diagonalIn)
  ) {
    return null;
  }

  return {
    widthIn,
    heightIn,
    diagonalIn,
    aspectA: aspect.a,
    aspectB: aspect.b,
    aspectLabel: aspect.label,
  };
}

function resolveThrow(
  input: ProjectorInput,
  screenWidthIn: number,
): { ratio: number; distanceIn: number; widthIn: number } | null {
  const ratioIn = parsePositive(input.throwRatio);
  const distInRaw = parsePositive(input.throwDistance);
  const widthRaw = parsePositive(input.throwWidth);

  const distIn =
    distInRaw != null
      ? toInches(distInRaw, input.throwDistanceUnit)
      : null;
  const widthIn =
    widthRaw != null
      ? toInches(widthRaw, input.throwWidthUnit)
      : screenWidthIn;

  if (input.throwDrive === 'ratio') {
    if (ratioIn == null || !(widthIn > 0)) return null;
    const distanceIn = throwDistance(ratioIn, widthIn);
    if (!(distanceIn > 0)) return null;
    return { ratio: ratioIn, distanceIn, widthIn };
  }

  if (input.throwDrive === 'distance') {
    if (distIn == null) return null;
    if (ratioIn != null) {
      const w = imageWidthFromThrow(distIn, ratioIn);
      if (!(w > 0)) return null;
      return { ratio: ratioIn, distanceIn: distIn, widthIn: w };
    }
    if (!(widthIn > 0)) return null;
    const ratio = throwRatio(distIn, widthIn);
    if (!(ratio > 0)) return null;
    return { ratio, distanceIn: distIn, widthIn };
  }

  // drive width
  if (!(widthIn > 0)) return null;
  if (ratioIn != null) {
    const distanceIn = throwDistance(ratioIn, widthIn);
    if (!(distanceIn > 0)) return null;
    return { ratio: ratioIn, distanceIn, widthIn };
  }
  if (distIn != null) {
    const ratio = throwRatio(distIn, widthIn);
    if (!(ratio > 0)) return null;
    return { ratio, distanceIn: distIn, widthIn };
  }
  return null;
}

export function evaluateProjector(input: ProjectorInput): {
  errors: ProjectorFieldErrors;
  result: ProjectorResult | null;
} {
  const errors = validateProjectorInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const screen = resolveScreenInches(input);
  if (!screen) {
    return {
      errors: { form: 'Unable to resolve screen dimensions.' },
      result: null,
    };
  }

  const res = resolveResolution(
    input.resolutionPreset,
    parsePositiveInt(input.customWidthPx),
    parsePositiveInt(input.customHeightPx),
  );
  if (!res) {
    return {
      errors: { form: 'Unable to resolve resolution.' },
      result: null,
    };
  }

  const idealAngle = idealAngleForStandard(
    input.viewingStandard,
    parsePositive(input.customViewAngleDeg),
  );
  if (idealAngle == null) {
    return {
      errors: { customViewAngleDeg: 'Enter a valid custom viewing angle.' },
      result: null,
    };
  }

  const lumens = parsePositive(input.lumens);
  const gain = parsePositive(input.screenGain);
  if (lumens == null || gain == null) {
    return { errors: { form: 'Enter lumens and screen gain.' }, result: null };
  }

  const throwSolved = resolveThrow(input, screen.widthIn);
  if (!throwSolved) {
    return {
      errors: {
        form: 'Enter any two of throw ratio, throw distance, and image width.',
      },
      result: null,
    };
  }

  const offsetPct = parseNonNeg(input.offsetPct) ?? 0;
  const lensShiftPct = input.lensShiftPct.trim()
    ? Number(input.lensShiftPct.trim().replace(/,/g, ''))
    : 0;
  if (!Number.isFinite(lensShiftPct)) {
    return {
      errors: { lensShiftPct: 'Enter a numeric lens-shift percentage.' },
      result: null,
    };
  }

  const desiredFl = input.desiredFl.trim()
    ? parsePositive(input.desiredFl)
    : null;

  // Guard brightness path
  const areaFt2 = areaIn2ToFt2(screenArea(screen.widthIn, screen.heightIn));
  if (!(areaFt2 > 0)) {
    return { errors: { form: 'Screen area is invalid.' }, result: null };
  }

  const result = buildProjectorResult({
    aspectA: screen.aspectA,
    aspectB: screen.aspectB,
    aspectLabel: screen.aspectLabel,
    widthPx: res.widthPx,
    heightPx: res.heightPx,
    widthIn: screen.widthIn,
    heightIn: screen.heightIn,
    diagonalIn: screen.diagonalIn,
    idealAngleDeg: idealAngle,
    lumens,
    screenGain: gain,
    ambient: input.ambient,
    desiredFl,
    throwRatioValue: throwSolved.ratio,
    throwDistanceIn: throwSolved.distanceIn,
    throwImageWidthIn: throwSolved.widthIn,
    offsetPct,
    lensShiftPct,
    mountPosition: input.mountPosition,
  });

  if (
    !Number.isFinite(result.screenFl) ||
    !Number.isFinite(result.throwDistanceIn) ||
    !Number.isFinite(result.idealDistanceIn)
  ) {
    return {
      errors: { form: 'Calculation produced a non-finite result.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

/** Apply patch and keep linked screen / throw display fields coherent. */
export function applyProjectorEdit(
  prev: ProjectorInput,
  patch: Partial<ProjectorInput>,
): ProjectorInput {
  const next: ProjectorInput = { ...prev, ...patch };

  // Resolution preset fills custom fields
  if (patch.resolutionPreset && patch.resolutionPreset !== 'custom') {
    const preset = RESOLUTION_PRESETS.find((p) => p.id === patch.resolutionPreset);
    if (preset?.widthPx != null && preset.heightPx != null) {
      next.customWidthPx = String(preset.widthPx);
      next.customHeightPx = String(preset.heightPx);
    }
  }

  if (patch.aspectPreset && patch.aspectPreset !== 'custom') {
    const preset = ASPECT_PRESETS.find((p) => p.id === patch.aspectPreset);
    if (preset) {
      next.customAspectA = String(preset.a);
      next.customAspectB = String(preset.b);
    }
  }

  // When aspect changes and diagonal drives, recompute width/height display
  const aspectChanged =
    patch.aspectPreset != null ||
    patch.customAspectA != null ||
    patch.customAspectB != null;
  const sizeChanged =
    patch.diagonal != null ||
    patch.width != null ||
    patch.height != null ||
    patch.diagonalUnit != null ||
    patch.sizeUnit != null ||
    patch.screenDrive != null ||
    aspectChanged;

  if (sizeChanged) {
    const screen = resolveScreenInches(next);
    if (screen) {
      if (next.screenDrive === 'diagonal') {
        next.width = formatNumberForInput(
          fromInches(screen.widthIn, next.sizeUnit),
        );
        next.height = formatNumberForInput(
          fromInches(screen.heightIn, next.sizeUnit),
        );
      } else if (next.screenDrive === 'width') {
        next.height = formatNumberForInput(
          fromInches(screen.heightIn, next.sizeUnit),
        );
        next.diagonal = formatNumberForInput(
          fromInches(screen.diagonalIn, next.diagonalUnit),
        );
      } else {
        next.width = formatNumberForInput(
          fromInches(screen.widthIn, next.sizeUnit),
        );
        next.diagonal = formatNumberForInput(
          fromInches(screen.diagonalIn, next.diagonalUnit),
        );
      }
      // Keep throw width in sync with screen when user has not overridden throw-drive width
      if (next.throwDrive === 'ratio' || next.throwDrive === 'distance') {
        next.throwWidth = formatNumberForInput(
          fromInches(screen.widthIn, next.throwWidthUnit),
        );
      }
    }
  }

  // Sync throw companion fields after throw edits
  const throwChanged =
    patch.throwRatio != null ||
    patch.throwDistance != null ||
    patch.throwWidth != null ||
    patch.throwDrive != null ||
    patch.throwDistanceUnit != null ||
    patch.throwWidthUnit != null;

  if (throwChanged || sizeChanged) {
    const screen = resolveScreenInches(next);
    if (screen) {
      const solved = resolveThrow(next, screen.widthIn);
      if (solved) {
        if (next.throwDrive === 'ratio') {
          next.throwDistance = formatNumberForInput(
            fromInches(solved.distanceIn, next.throwDistanceUnit),
          );
          next.throwWidth = formatNumberForInput(
            fromInches(solved.widthIn, next.throwWidthUnit),
          );
        } else if (next.throwDrive === 'distance') {
          next.throwRatio = formatNumberForInput(solved.ratio, 4);
          next.throwWidth = formatNumberForInput(
            fromInches(solved.widthIn, next.throwWidthUnit),
          );
        } else {
          next.throwRatio = formatNumberForInput(solved.ratio, 4);
          next.throwDistance = formatNumberForInput(
            fromInches(solved.distanceIn, next.throwDistanceUnit),
          );
        }
      }
    }
  }

  return next;
}
