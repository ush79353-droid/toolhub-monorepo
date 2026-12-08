import {
  buildTvMountingHeightResult,
  diagonalToMeters,
  lengthToMeters,
  optimalWatchingDistance,
  screenWidthFromDiagonal,
} from './calculation';
import type {
  DiagonalUnit,
  DistanceMode,
  LengthUnit,
  TvMountingHeightFieldErrors,
  TvMountingHeightInput,
  TvMountingHeightResult,
} from './types';

const DIAG_UNITS = new Set<DiagonalUnit>(['in', 'cm']);
const LEN_UNITS = new Set<LengthUnit>(['cm', 'in', 'm']);
const DIST_MODES = new Set<DistanceMode>(['optimal', 'custom']);

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) return null;
  return n;
}

function parseFinite(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function validateTvMountingHeightInput(
  input: TvMountingHeightInput,
): TvMountingHeightFieldErrors {
  const errors: TvMountingHeightFieldErrors = {};

  if (!DIAG_UNITS.has(input.screenUnit)) errors.form = 'Select a screen unit.';
  if (!LEN_UNITS.has(input.watchingUnit)) {
    errors.form = 'Select a watching-height unit.';
  }
  if (!LEN_UNITS.has(input.customDistanceUnit)) {
    errors.form = 'Select a distance unit.';
  }
  if (!DIST_MODES.has(input.distanceMode)) {
    errors.form = 'Select a watching-distance mode.';
  }

  if (parsePositive(input.screenSize) == null) {
    errors.screenSize = 'Enter a positive screen diagonal.';
  }
  if (parsePositive(input.watchingHeight) == null) {
    errors.watchingHeight = 'Enter a positive watching (eye) height.';
  }

  const angle = parseFinite(input.viewingAngleDeg);
  if (angle == null || !(angle > 0) || !(angle < 180)) {
    errors.viewingAngleDeg = 'Enter a viewing angle between 0° and 180°.';
  }

  const tilt = parseFinite(input.tiltAngleDeg);
  if (tilt == null || Math.abs(tilt) >= 90) {
    errors.tiltAngleDeg = 'Enter a tilt between −90° and 90° (exclusive).';
  }

  if (input.distanceMode === 'custom') {
    if (parsePositive(input.customDistance) == null) {
      errors.customDistance = 'Enter a positive watching distance.';
    }
  }

  return errors;
}

export function evaluateTvMountingHeight(input: TvMountingHeightInput): {
  errors: TvMountingHeightFieldErrors;
  result: TvMountingHeightResult | null;
} {
  const errors = validateTvMountingHeightInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const screenVal = parsePositive(input.screenSize)!;
  const whVal = parsePositive(input.watchingHeight)!;
  const viewingAngleDeg = parseFinite(input.viewingAngleDeg)!;
  const tiltAngleDeg = parseFinite(input.tiltAngleDeg)!;

  const diagonalM = diagonalToMeters(screenVal, input.screenUnit);
  const watchingHeightM = lengthToMeters(whVal, input.watchingUnit);
  if (!(diagonalM > 0) || !(watchingHeightM > 0)) {
    return { errors: { form: 'Unable to normalize lengths.' }, result: null };
  }

  const widthM = screenWidthFromDiagonal(diagonalM);
  const optimalDistanceM = optimalWatchingDistance(widthM, viewingAngleDeg);

  let distanceM: number;
  if (input.distanceMode === 'optimal') {
    distanceM = optimalDistanceM;
  } else {
    distanceM = lengthToMeters(
      parsePositive(input.customDistance)!,
      input.customDistanceUnit,
    );
  }

  if (!(distanceM > 0) || !Number.isFinite(distanceM)) {
    return {
      errors: { form: 'Watching distance must be positive and finite.' },
      result: null,
    };
  }

  if (Math.abs(viewingAngleDeg) >= 90) {
    return {
      errors: {
        viewingAngleDeg:
          'Viewing angle must be under 90° for the center-height model.',
      },
      result: null,
    };
  }

  const result = buildTvMountingHeightResult({
    diagonalM,
    watchingHeightM,
    viewingAngleDeg,
    tiltAngleDeg,
    distanceMode: input.distanceMode,
    distanceM,
  });

  if (
    !Number.isFinite(result.tvCenterM) ||
    !Number.isFinite(result.tvBottomM) ||
    !Number.isFinite(result.tvTopM) ||
    result.tvBottomM < 0
  ) {
    return {
      errors: {
        form: 'Mounting plan produced an invalid height (check angles and distance).',
      },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function applyTvMountingHeightEdit(
  prev: TvMountingHeightInput,
  patch: Partial<TvMountingHeightInput>,
): TvMountingHeightInput {
  return { ...prev, ...patch };
}
