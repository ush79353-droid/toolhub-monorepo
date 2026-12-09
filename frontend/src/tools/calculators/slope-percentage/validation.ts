import {
  buildSlopePercentageResult,
  parseNumber,
  pickSlopePath,
  toMeters,
  type SlopePath,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type SlopePercentageFieldErrors,
  type SlopePercentageInput,
  type SlopePercentageResult,
} from './types';

export function evaluateSlopePercentage(input: SlopePercentageInput): {
  errors: SlopePercentageFieldErrors;
  result: SlopePercentageResult | null;
  incomplete: boolean;
} {
  const errors: SlopePercentageFieldErrors = {};

  const riseRaw = input.rise;
  const runRaw = input.run;
  const angleRaw = input.angle;
  const percentRaw = input.percent;

  const riseN = parseNumber(riseRaw);
  const runN = parseNumber(runRaw);
  const angleN = parseNumber(angleRaw);
  const percentN = parseNumber(percentRaw);

  if (riseRaw.trim() && riseN == null) {
    errors.rise = 'Please enter a valid numerical value.';
  }
  if (runRaw.trim() && runN == null) {
    errors.run = 'Please enter a valid numerical value.';
  }
  if (angleRaw.trim() && angleN == null) {
    errors.angle = 'Please enter a valid numerical value.';
  }
  if (percentRaw.trim() && percentN == null) {
    errors.percent = 'Please enter a valid numerical value.';
  }

  if (errors.rise || errors.run || errors.angle || errors.percent) {
    return { errors, result: null, incomplete: true };
  }

  const hasRise = riseN != null;
  const hasRun = runN != null;
  const hasAngle = angleN != null;
  const hasPercent = percentN != null;

  if (!hasRise && !hasRun && !hasAngle && !hasPercent) {
    return { errors: {}, result: null, incomplete: true };
  }

  if (hasAngle && Math.abs(angleN!) >= 90) {
    return {
      errors: {
        angle:
          Math.abs(angleN!) === 90
            ? 'Slope percentage is undefined at ±90° because the tangent is undefined (vertical slope).'
            : 'Please enter a valid angle between -90° and 90°.',
      },
      result: null,
      incomplete: false,
    };
  }

  const path = pickSlopePath({
    hasRise,
    hasRun,
    hasAngle,
    hasPercent,
    lastEdited: input.lastEdited,
  });

  if (!path) {
    const soft: SlopePercentageFieldErrors = {};
    if (input.lastEdited === 'rise' && !hasRise) {
      soft.rise = 'Please enter the rise value.';
    } else if (input.lastEdited === 'run' && !hasRun) {
      soft.run = 'Please enter the run value.';
    } else if (!hasRise && !hasRun && !hasAngle && !hasPercent) {
      soft.rise = 'Please enter the rise value.';
    }
    return { errors: soft, result: null, incomplete: true };
  }

  if (pathNeedsRiseRun(path) && hasRise && hasRun && runN === 0) {
    return {
      errors: {
        run: 'Run cannot be zero when calculating slope percentage.',
      },
      result: null,
      incomplete: false,
    };
  }

  if (
    (path === 'rise-run' || path === 'run-percent' || path === 'run-angle') &&
    hasRun &&
    runN === 0 &&
    path === 'rise-run'
  ) {
    return {
      errors: {
        run: 'Run cannot be zero when calculating slope percentage.',
      },
      result: null,
      incomplete: false,
    };
  }

  if (path === 'rise-percent' && hasPercent && percentN === 0 && hasRise && riseN !== 0) {
    return {
      errors: {
        percent:
          'Slope percentage cannot be zero when calculating run from a nonzero rise.',
      },
      result: null,
      incomplete: false,
    };
  }

  // Soft prompts when a path needs a second value
  if (path === 'rise-run' && (!hasRise || !hasRun)) {
    const soft: SlopePercentageFieldErrors = {};
    if (!hasRise) soft.rise = 'Please enter the rise value.';
    if (!hasRun) soft.run = 'Please enter the run value.';
    return { errors: soft, result: null, incomplete: true };
  }

  const riseM = hasRise ? toMeters(riseN!, input.riseUnit) : null;
  const runM = hasRun ? toMeters(runN!, input.runUnit) : null;

  if (path === 'rise-run' && runM === 0) {
    return {
      errors: {
        run: 'Run cannot be zero when calculating slope percentage.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildSlopePercentageResult({
    riseM,
    runM,
    angleDeg: hasAngle ? angleN : null,
    percent: hasPercent ? percentN : null,
    riseUnit: input.riseUnit,
    runUnit: input.runUnit,
    path,
  });

  if (!result) {
    return {
      errors: {
        form:
          path === 'angle' || path === 'rise-angle' || path === 'run-angle'
            ? 'Unable to calculate — angle may be too close to vertical.'
            : 'Unable to calculate with these values.',
      },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

function pathNeedsRiseRun(path: SlopePath): boolean {
  return path === 'rise-run';
}

export function resetSlopePercentageCalculator(): SlopePercentageInput {
  return createDefaultInput();
}

export function clearSlopePercentageCalculator(): SlopePercentageInput {
  return createBlankInput();
}
