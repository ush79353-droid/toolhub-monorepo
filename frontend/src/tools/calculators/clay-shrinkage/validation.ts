import {
  calculateClayShrinkage,
  combinedStageShrinkage,
  measureTestTile,
  toCm,
} from './calculation';
import type {
  ClayShrinkageFieldErrors,
  ClayShrinkageInput,
  ClayShrinkageResult,
  TestTileResult,
} from './types';

const MAX_DIM_CM = 1_000_000; // 10 km — overflow guard
const MAX_PCT = 99.999999;

function parseOptionalNumber(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  return n;
}

function validatePositiveDim(
  raw: string,
  label: string,
  unit: ClayShrinkageInput['unit'],
  errors: ClayShrinkageFieldErrors,
  key: keyof ClayShrinkageFieldErrors
): number | null {
  const n = parseOptionalNumber(raw);
  if (n === null) {
    errors[key] = `Enter a valid positive ${label}.`;
    return null;
  }
  if (Number.isNaN(n) || n <= 0) {
    errors[key] = `Enter a valid positive ${label}.`;
    return null;
  }
  const cm = toCm(n, unit);
  if (!Number.isFinite(cm) || cm > MAX_DIM_CM) {
    errors[key] = `${label} is unreasonably large.`;
    return null;
  }
  return cm;
}

function validatePct(
  raw: string,
  label: string,
  errors: ClayShrinkageFieldErrors,
  key: keyof ClayShrinkageFieldErrors,
  required: boolean
): number | null {
  const n = parseOptionalNumber(raw);
  if (n === null) {
    if (required) {
      errors[key] = `Enter ${label}.`;
    }
    return null;
  }
  if (Number.isNaN(n) || n < 0 || n >= 100) {
    errors[key] = `${label} must be at least 0% and less than 100%.`;
    return null;
  }
  if (n > MAX_PCT) {
    errors[key] = `${label} must be less than 100%.`;
    return null;
  }
  return n;
}

export function evaluateClayShrinkage(input: ClayShrinkageInput): {
  errors: ClayShrinkageFieldErrors;
  result: ClayShrinkageResult | null;
} {
  const errors: ClayShrinkageFieldErrors = {};

  const lengthCm = validatePositiveDim(
    input.length,
    'length',
    input.unit,
    errors,
    'length'
  );
  const heightCm = validatePositiveDim(
    input.height,
    'height',
    input.unit,
    errors,
    'height'
  );
  const widthCm = validatePositiveDim(
    input.width,
    'width',
    input.unit,
    errors,
    'width'
  );

  let shrinkagePct: number | null = null;
  let stagesApplied = false;
  let combinedFromStages: number | null = null;

  if (input.useCombinedStages) {
    const drying = validatePct(
      input.dryingPct,
      'Drying shrinkage',
      errors,
      'dryingPct',
      true
    );
    const firing = validatePct(
      input.firingPct,
      'Firing shrinkage',
      errors,
      'firingPct',
      true
    );
    if (drying != null && firing != null) {
      combinedFromStages = combinedStageShrinkage(drying, firing);
      shrinkagePct = combinedFromStages;
      stagesApplied = true;
    }
  } else {
    shrinkagePct = validatePct(
      input.shrinkagePct,
      'Shrinkage',
      errors,
      'shrinkagePct',
      true
    );
  }

  let testTile: TestTileResult | null = null;
  if (input.testOpen) {
    const o = parseOptionalNumber(input.testOriginal);
    const d = parseOptionalNumber(input.testDried);
    const f = parseOptionalNumber(input.testFired);
    if (o === null || d === null || f === null) {
      if (o === null)
        errors.testOriginal = 'Enter original test length.';
      if (d === null) errors.testDried = 'Enter dried test length.';
      if (f === null) errors.testFired = 'Enter fired test length.';
    } else if (
      Number.isNaN(o!) ||
      Number.isNaN(d!) ||
      Number.isNaN(f!) ||
      o! <= 0 ||
      d! <= 0 ||
      f! <= 0
    ) {
      if (o != null && (Number.isNaN(o) || o <= 0))
        errors.testOriginal = 'Original test length must be positive.';
      if (d != null && (Number.isNaN(d) || d <= 0))
        errors.testDried = 'Dried test length must be positive.';
      if (f != null && (Number.isNaN(f) || f <= 0))
        errors.testFired = 'Fired test length must be positive.';
    } else {
      const oCm = toCm(o!, input.testUnit);
      const dCm = toCm(d!, input.testUnit);
      const fCm = toCm(f!, input.testUnit);
      testTile = measureTestTile({
        original: oCm,
        dried: dCm,
        fired: fCm,
      });
    }
  }

  if (
    lengthCm == null ||
    heightCm == null ||
    widthCm == null ||
    shrinkagePct == null
  ) {
    if (
      !errors.length &&
      !errors.height &&
      !errors.width &&
      !errors.shrinkagePct &&
      !errors.dryingPct &&
      !errors.firingPct
    ) {
      errors.form = 'Please enter all required dimensions.';
    }
    return { errors, result: null };
  }

  const result = calculateClayShrinkage({
    mode: input.mode,
    lengthCm,
    heightCm,
    widthCm,
    shrinkagePct,
    unit: input.unit,
    clayPreset: input.clayPreset,
    stagesApplied,
    combinedFromStages,
    testTile,
  });

  return { errors, result };
}
