import {
  buildMagnificationResult,
  formatNumberForInput,
  imageDistanceFromFu,
  imageDistanceFromMu,
  imageHeightFromM,
  magnificationFromDistances,
  magnificationFromFu,
  magnificationFromHeights,
  mmToUnit,
  objectDistanceFromFv,
  objectHeightFromM,
  unitToMm,
} from './calculation';
import {
  LENGTH_UNITS,
  type DriveField,
  type LengthUnit,
  type MagnificationLensFieldErrors,
  type MagnificationLensInput,
  type MagnificationLensResult,
} from './types';

const UNIT_IDS = new Set(LENGTH_UNITS.map((u) => u.id));

function parseFinite(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function parseFocal(raw: string): number | null {
  const n = parseFinite(raw);
  if (n == null || n === 0) return null;
  return n;
}

function parseNonZero(raw: string): number | null {
  const n = parseFinite(raw);
  if (n == null || n === 0) return null;
  return n;
}

export function validateMagnificationLensInput(
  input: MagnificationLensInput,
): MagnificationLensFieldErrors {
  const errors: MagnificationLensFieldErrors = {};

  for (const u of [
    input.focalUnit,
    input.objectUnit,
    input.imageUnit,
    input.objectHeightUnit,
    input.imageHeightUnit,
  ]) {
    if (!UNIT_IDS.has(u as LengthUnit)) {
      errors.form = 'Select a valid length unit.';
      break;
    }
  }

  if (parseFocal(input.focalLength) == null) {
    errors.focalLength = 'Enter a non-zero focal length (f ≠ 0).';
  }

  if (input.drive === 'v') {
    if (parseNonZero(input.imageDistance) == null) {
      errors.imageDistance = 'Enter a non-zero image distance.';
    }
  } else if (input.drive === 'm') {
    if (parseFinite(input.magnification) == null) {
      errors.magnification = 'Enter a finite magnification.';
    }
    if (parseNonZero(input.objectDistance) == null) {
      errors.objectDistance =
        'Enter a non-zero object distance when driving from m.';
    }
  } else if (input.drive === 'hi') {
    if (parseFinite(input.objectHeight) == null) {
      errors.objectHeight = 'Enter object height.';
    }
    if (parseFinite(input.imageHeight) == null) {
      errors.imageHeight = 'Enter image height.';
    }
    if (parseNonZero(input.objectDistance) == null) {
      errors.objectDistance = 'Enter a non-zero object distance.';
    }
  } else {
    // f-u / ho
    if (parseNonZero(input.objectDistance) == null) {
      errors.objectDistance = 'Enter a non-zero object distance.';
    }
  }

  return errors;
}

function solveCore(input: MagnificationLensInput): {
  fMm: number;
  uMm: number;
  vMm: number;
  m: number;
  method: string;
} | null {
  const fVal = parseFocal(input.focalLength);
  if (fVal == null) return null;
  const fMm = unitToMm(fVal, input.focalUnit);

  if (input.drive === 'v') {
    const vVal = parseNonZero(input.imageDistance);
    if (vVal == null) return null;
    const vMm = unitToMm(vVal, input.imageUnit);
    const uMm = objectDistanceFromFv(fMm, vMm);
    if (uMm == null || uMm === 0) return null;
    const m = magnificationFromDistances(vMm, uMm);
    if (!Number.isFinite(m)) return null;
    return {
      fMm,
      uMm,
      vMm,
      m,
      method: 'Thin lens from f & v → u; m = −v/u',
    };
  }

  if (input.drive === 'm') {
    const m = parseFinite(input.magnification);
    const uVal = parseNonZero(input.objectDistance);
    if (m == null || uVal == null) return null;
    const uMm = unitToMm(uVal, input.objectUnit);
    const vMm = imageDistanceFromMu(m, uMm);
    if (!Number.isFinite(vMm)) return null;
    return {
      fMm,
      uMm,
      vMm,
      m,
      method: 'From m & u → v = −m·u',
    };
  }

  if (input.drive === 'hi') {
    const hoVal = parseFinite(input.objectHeight);
    const hiVal = parseFinite(input.imageHeight);
    const uVal = parseNonZero(input.objectDistance);
    if (hoVal == null || hiVal == null || uVal == null || hoVal === 0) {
      return null;
    }
    const hoMm = unitToMm(hoVal, input.objectHeightUnit);
    const hiMm = unitToMm(hiVal, input.imageHeightUnit);
    const uMm = unitToMm(uVal, input.objectUnit);
    const m = magnificationFromHeights(hiMm, hoMm);
    if (!Number.isFinite(m)) return null;
    const vMm = imageDistanceFromMu(m, uMm);
    return {
      fMm,
      uMm,
      vMm,
      m,
      method: 'm = hi/ho; v = −m·u',
    };
  }

  const uVal = parseNonZero(input.objectDistance);
  if (uVal == null) return null;
  const uMm = unitToMm(uVal, input.objectUnit);
  const vMm = imageDistanceFromFu(fMm, uMm);
  if (vMm == null) return null;
  const m = magnificationFromFu(fMm, uMm);
  if (m == null || !Number.isFinite(m)) return null;
  return {
    fMm,
    uMm,
    vMm,
    m,
    method: 'Thin lens from f & u → v; m = −f/(u−f)',
  };
}

export function evaluateMagnificationLens(input: MagnificationLensInput): {
  errors: MagnificationLensFieldErrors;
  result: MagnificationLensResult | null;
} {
  const errors = validateMagnificationLensInput(input);
  if (
    errors.form ||
    errors.focalLength ||
    errors.objectDistance ||
    errors.imageDistance ||
    errors.magnification ||
    errors.objectHeight ||
    errors.imageHeight
  ) {
    return { errors, result: null };
  }

  const core = solveCore(input);
  if (!core) {
    return {
      errors: {
        ...errors,
        form:
          'Unable to solve. Ensure u ≠ f (image would be at infinity) and all values are finite.',
      },
      result: null,
    };
  }

  let hoMm: number | null = null;
  let hiMm: number | null = null;
  const hoVal = parseFinite(input.objectHeight);
  const hiVal = parseFinite(input.imageHeight);

  if (input.drive === 'hi' && hoVal != null && hiVal != null) {
    hoMm = unitToMm(hoVal, input.objectHeightUnit);
    hiMm = unitToMm(hiVal, input.imageHeightUnit);
  } else if (hoVal != null) {
    hoMm = unitToMm(hoVal, input.objectHeightUnit);
    hiMm = imageHeightFromM(core.m, hoMm);
  } else if (hiVal != null && core.m !== 0) {
    hiMm = unitToMm(hiVal, input.imageHeightUnit);
    hoMm = objectHeightFromM(core.m, hiMm);
  }

  return {
    errors,
    result: buildMagnificationResult({
      fMm: core.fMm,
      uMm: core.uMm,
      vMm: core.vMm,
      m: core.m,
      hoMm,
      hiMm,
      method: core.method,
      displayUnit: input.focalUnit,
    }),
  };
}

/** Sync dependent fields after an edit; never overwrite the edited source field. */
export function applyMagnificationEdit(
  input: MagnificationLensInput,
  patch: Partial<MagnificationLensInput> & { drive?: DriveField },
): MagnificationLensInput {
  let next: MagnificationLensInput = { ...input, ...patch };

  if (patch.focalLength != null || patch.objectDistance != null) {
    next = { ...next, drive: 'f-u' };
  } else if (patch.imageDistance != null) {
    next = { ...next, drive: 'v' };
  } else if (patch.magnification != null) {
    next = { ...next, drive: 'm' };
  } else if (patch.imageHeight != null) {
    next = { ...next, drive: 'hi' };
  } else if (patch.objectHeight != null) {
    next = { ...next, drive: 'f-u' };
  }
  if (patch.drive != null) next = { ...next, drive: patch.drive };

  const { result } = evaluateMagnificationLens(next);
  if (!result) return next;

  const keep = {
    objectDistance: patch.objectDistance != null,
    imageDistance: patch.imageDistance != null,
    magnification: patch.magnification != null,
    objectHeight: patch.objectHeight != null,
    imageHeight: patch.imageHeight != null,
  };

  return {
    ...next,
    objectDistance: keep.objectDistance
      ? next.objectDistance
      : formatNumberForInput(
          mmToUnit(result.objectDistanceMm, next.objectUnit),
        ),
    imageDistance: keep.imageDistance
      ? next.imageDistance
      : formatNumberForInput(
          mmToUnit(result.imageDistanceMm, next.imageUnit),
        ),
    magnification: keep.magnification
      ? next.magnification
      : formatNumberForInput(result.magnification),
    objectHeight: keep.objectHeight
      ? next.objectHeight
      : result.objectHeightMm != null
        ? formatNumberForInput(
            mmToUnit(result.objectHeightMm, next.objectHeightUnit),
          )
        : next.objectHeight,
    imageHeight: keep.imageHeight
      ? next.imageHeight
      : result.imageHeightMm != null
        ? formatNumberForInput(
            mmToUnit(result.imageHeightMm, next.imageHeightUnit),
          )
        : next.imageHeight,
  };
}
