import {
  calculateBasicStair,
  calculateComprehensiveStair,
  convertLengthToMillimeters,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type StairFieldErrors,
  type StairInput,
  type StairResult,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseNumber(
  raw: string,
  label: string,
  opts: { required: boolean; integer?: boolean },
):
  | { ok: true; value: number | null }
  | { ok: false; error: string } {
  if (!isFilled(raw)) {
    if (opts.required) return { ok: false, error: `${label} is required.` };
    return { ok: true, value: null };
  }
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw.trim())) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  if (opts.integer && !Number.isInteger(n)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  return { ok: true, value: n };
}

export function evaluateStair(input: StairInput): {
  errors: StairFieldErrors;
  result: StairResult | null;
  incomplete: boolean;
} {
  const riseEmpty = !isFilled(input.totalRise);
  const runEmpty =
    input.runMode === 'one-run'
      ? !isFilled(input.oneRun)
      : !isFilled(input.totalRun);
  if (riseEmpty && runEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: StairFieldErrors = {};
  const riseP = parseNumber(input.totalRise, 'Total rise', { required: true });
  if (!riseP.ok) errors.totalRise = riseP.error;
  else if (riseP.value != null && !(riseP.value > 0)) {
    errors.totalRise = 'Total rise must be greater than zero.';
  }

  if (input.runMode === 'one-run' && input.treadMode !== 'has-tread') {
    const r = parseNumber(input.oneRun, 'Run', { required: true });
    if (!r.ok) errors.oneRun = r.error;
    else if (r.value != null && !(r.value > 0)) {
      errors.oneRun = 'Run must be greater than zero.';
    }
  } else if (input.runMode === 'total-run' && input.treadMode !== 'has-tread') {
    const r = parseNumber(input.totalRun, 'Total run', { required: true });
    if (!r.ok) errors.totalRun = r.error;
    else if (r.value != null && !(r.value > 0)) {
      errors.totalRun = 'Total run must be greater than zero.';
    }
  }

  if (input.panel === 'comprehensive') {
    if (input.riseMode === 'fixed-rise') {
      const fr = parseNumber(input.fixedRise, 'Fixed rise', { required: true });
      if (!fr.ok) errors.fixedRise = fr.error;
      else if (fr.value != null && !(fr.value > 0)) {
        errors.fixedRise = 'Fixed rise must be greater than zero.';
      }
    } else {
      const fs = parseNumber(input.fixedSteps, 'Number of steps', {
        required: true,
        integer: true,
      });
      if (!fs.ok) errors.fixedSteps = fs.error;
      else if (fs.value != null && fs.value < 2) {
        errors.fixedSteps = 'Number of steps must be at least 2.';
      }
    }

    if (input.treadMode === 'has-tread') {
      const td = parseNumber(input.treadDepth, 'Tread depth', {
        required: true,
      });
      if (!td.ok) errors.treadDepth = td.error;
      else if (td.value != null && !(td.value > 0)) {
        errors.treadDepth = 'Tread depth must be greater than zero.';
      }
    }

    if (input.headroomMode === 'restricted') {
      const hr = parseNumber(input.headroom, 'Headroom', { required: true });
      if (!hr.ok) errors.headroom = hr.error;
      else if (hr.value != null && !(hr.value > 0)) {
        errors.headroom = 'Headroom must be greater than zero.';
      }
      const ft = parseNumber(input.floorThickness, 'Floor thickness', {
        required: true,
      });
      if (!ft.ok) errors.floorThickness = ft.error;
      else if (ft.value != null && !(ft.value > 0)) {
        errors.floorThickness = 'Floor thickness must be greater than zero.';
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  try {
    const totalRiseMm = convertLengthToMillimeters(
      riseP.ok && riseP.value != null ? riseP.value : 0,
      input.totalRiseUnit,
    );
    const displayUnit = input.totalRiseUnit;

    if (input.panel === 'basic') {
      const result = calculateBasicStair({
        runMode: input.runMode,
        oneRunMm:
          input.runMode === 'one-run'
            ? convertLengthToMillimeters(
                Number(input.oneRun),
                input.oneRunUnit,
              )
            : undefined,
        totalRunMm:
          input.runMode === 'total-run'
            ? convertLengthToMillimeters(
                Number(input.totalRun),
                input.totalRunUnit,
              )
            : undefined,
        totalRiseMm,
        displayUnit,
      });
      return { errors: {}, result, incomplete: false };
    }

    const result = calculateComprehensiveStair({
      runMode: input.runMode,
      oneRunMm:
        input.runMode === 'one-run' && input.treadMode !== 'has-tread'
          ? convertLengthToMillimeters(Number(input.oneRun), input.oneRunUnit)
          : undefined,
      totalRunMm:
        input.runMode === 'total-run' && input.treadMode !== 'has-tread'
          ? convertLengthToMillimeters(
              Number(input.totalRun),
              input.totalRunUnit,
            )
          : undefined,
      totalRiseMm,
      riseMode: input.riseMode,
      targetRiseMm:
        input.riseMode === 'fixed-rise'
          ? convertLengthToMillimeters(
              Number(input.fixedRise),
              input.fixedRiseUnit,
            )
          : undefined,
      fixedSteps:
        input.riseMode === 'fixed-steps'
          ? Number(input.fixedSteps)
          : undefined,
      treadMode: input.treadMode,
      treadDepthMm:
        input.treadMode === 'has-tread'
          ? convertLengthToMillimeters(
              Number(input.treadDepth),
              input.treadDepthUnit,
            )
          : undefined,
      headroomMode: input.headroomMode,
      headroomMm:
        input.headroomMode === 'restricted'
          ? convertLengthToMillimeters(
              Number(input.headroom),
              input.headroomUnit,
            )
          : undefined,
      floorThicknessMm:
        input.headroomMode === 'restricted'
          ? convertLengthToMillimeters(
              Number(input.floorThickness),
              input.floorThicknessUnit,
            )
          : undefined,
      mountMode: input.mountMode,
      displayUnit,
    });
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetStairCalculator(): StairInput {
  return createDefaultInput();
}

export function clearStairCalculator(): StairInput {
  return createBlankInput();
}
