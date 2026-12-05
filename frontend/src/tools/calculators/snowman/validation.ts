import {
  areaToM2,
  calculateSnowArea,
  depthToMeters,
  generateSnowmanResult,
  lengthToMeters,
  ratioLabelFromParts,
  resolveDensityKgM3,
  resolveRatioParts,
} from './calculation';
import type {
  BallCount,
  SnowmanFieldErrors,
  SnowmanInput,
  SnowmanResult,
} from './types';

function parsePos(
  raw: string,
  label: string,
  errors: SnowmanFieldErrors,
  key: keyof SnowmanFieldErrors,
  opts?: { allowZero?: boolean; allowEmpty?: boolean }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (opts?.allowEmpty) return null;
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (opts?.allowZero ? n < 0 : n <= 0) {
    errors[key] = `${label} must be greater than zero.`;
    return null;
  }
  return n;
}

export function evaluateSnowman(input: SnowmanInput): {
  errors: SnowmanFieldErrors;
  result: SnowmanResult | null;
} {
  const errors: SnowmanFieldErrors = {};

  let density: number | null = null;
  try {
    const custom = parsePos(
      input.customDensity,
      'custom density',
      errors,
      'customDensity',
      { allowEmpty: input.densityPreset !== 'custom' }
    );
    density = resolveDensityKgM3(
      input.densityPreset,
      custom ?? 0
    );
  } catch (e) {
    errors.customDensity =
      e instanceof Error ? e.message : 'Invalid density.';
  }

  const depthVal = parsePos(input.depth, 'snow depth', errors, 'depth');
  const depthM =
    depthVal != null ? depthToMeters(depthVal, input.depthUnit) : null;

  let areaM2: number | null = null;
  if (input.areaMode === 'known') {
    const a = parsePos(input.areaKnown, 'snow area', errors, 'areaKnown');
    if (a != null) areaM2 = areaToM2(a, input.areaUnit);
  } else if (input.areaShape === 'rect') {
    const L = parsePos(input.length, 'length', errors, 'length');
    const W = parsePos(input.width, 'width', errors, 'width');
    if (L != null && W != null) {
      areaM2 = calculateSnowArea({
        shape: 'rect',
        lengthM: lengthToMeters(L, input.lengthUnit),
        widthM: lengthToMeters(W, input.lengthUnit),
        radiusM: 0,
      });
    }
  } else {
    const R = parsePos(input.radius, 'radius', errors, 'radius');
    if (R != null) {
      areaM2 = calculateSnowArea({
        shape: 'circle',
        lengthM: 0,
        widthM: 0,
        radiusM: lengthToMeters(R, input.lengthUnit),
      });
    }
  }

  let ratioParts: number[] | null = null;
  try {
    const custom = [
      parsePos(input.customRatioA, 'ratio A', errors, 'customRatioA', {
        allowEmpty: input.ratioPreset !== 'custom',
      }) ?? 0,
      parsePos(input.customRatioB, 'ratio B', errors, 'customRatioB', {
        allowEmpty: input.ratioPreset !== 'custom',
      }) ?? 0,
      parsePos(input.customRatioC, 'ratio C', errors, 'customRatioC', {
        allowEmpty: input.ratioPreset !== 'custom' || input.ballCount === 2,
      }) ?? 0,
    ];
    if (input.ratioPreset === 'custom' && Object.keys(errors).some((k) =>
      k.startsWith('customRatio')
    )) {
      // keep errors
    } else {
      ratioParts = resolveRatioParts(
        input.ballCount as BallCount,
        input.ratioPreset,
        custom
      );
    }
  } catch (e) {
    errors.form = e instanceof Error ? e.message : 'Invalid ratio.';
  }

  if (input.driveDim === 'medium' && input.ballCount === 2) {
    errors.driveValue = 'Medium diameter applies only to three-ball builds.';
  }

  const driveVal = parsePos(
    input.driveValue,
    'driving dimension',
    errors,
    'driveValue'
  );
  const driveMeters =
    driveVal != null ? lengthToMeters(driveVal, input.dimUnit) : null;

  const lift = parsePos(
    input.liftThresholdKg,
    'lift threshold',
    errors,
    'liftThresholdKg'
  );

  let ambientC: number | null = null;
  const ambRaw = input.ambientC.trim();
  if (ambRaw !== '') {
    const n = Number(ambRaw);
    if (!Number.isFinite(n)) {
      errors.ambientC = 'Ambient temperature must be a number.';
    } else {
      ambientC = n;
    }
  }

  if (
    density == null ||
    depthM == null ||
    areaM2 == null ||
    ratioParts == null ||
    driveMeters == null ||
    lift == null ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateSnowmanResult({
        mode: input.mode,
        densityKgM3: density,
        depthM,
        areaM2,
        ballCount: input.ballCount,
        ratioParts,
        ratioLabel: ratioLabelFromParts(ratioParts),
        driveDim: input.driveDim,
        driveMeters,
        liftThresholdKg: lift,
        ambientC,
        sun: input.sun,
        wind: input.wind,
      }),
    };
  } catch (e) {
    errors.form = e instanceof Error ? e.message : 'Calculation failed.';
    return { errors, result: null };
  }
}
