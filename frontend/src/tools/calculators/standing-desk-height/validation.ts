import {
  computeStandingDeskHeight,
  durationToHours,
  heightToCm,
  weightToKg,
} from './calculation';
import type {
  StandingDeskHeightFieldErrors,
  StandingDeskHeightInput,
  StandingDeskHeightResult,
} from './types';

function parseNum(
  raw: string,
  label: string,
  opts: { min?: number; max?: number; allowEmpty?: boolean } = {}
):
  | { ok: true; value: number }
  | { ok: false; error: string }
  | { ok: true; value: null } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    if (opts.allowEmpty) return { ok: true, value: null };
    return { ok: false, error: `${label} is required.` };
  }
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be finite.` };
  }
  if (opts.min != null && value < opts.min) {
    return { ok: false, error: `${label} must be at least ${opts.min}.` };
  }
  if (opts.max != null && value > opts.max) {
    return { ok: false, error: `${label} must be at most ${opts.max}.` };
  }
  return { ok: true, value };
}

export function validateStandingDeskHeightInputs(
  input: StandingDeskHeightInput
): { ok: boolean; errors: StandingDeskHeightFieldErrors } {
  const errors: StandingDeskHeightFieldErrors = {};

  if (input.focus === 'standing' || input.focus === 'sitting') {
    if (input.heightUnit === 'ftin') {
      const ft = parseNum(input.heightFt, 'Height (feet)', { min: 0, max: 8 });
      const inches = parseNum(input.heightIn, 'Height (inches)', {
        min: 0,
        max: 11.99,
      });
      if (!ft.ok) errors.heightFt = ft.error;
      if (!inches.ok) errors.heightIn = inches.error;
    } else {
      const max =
        input.heightUnit === 'm' ? 3 : input.heightUnit === 'in' ? 100 : 250;
      const h = parseNum(input.heightValue, 'Height', { min: 0.01, max });
      if (!h.ok) errors.heightValue = h.error;
    }

    if (!input.heightIncludesShoes) {
      const shoe = parseNum(input.shoeHeightCm, 'Shoe sole height (cm)', {
        min: 0,
        max: 15,
      });
      if (!shoe.ok) errors.shoeHeightCm = shoe.error;
    }

    const adj = parseNum(input.personalAdjustmentCm, 'Personal adjustment (cm)', {
      min: -20,
      max: 20,
    });
    if (!adj.ok) errors.personalAdjustmentCm = adj.error;

    if (input.method === 'measured-elbow' && input.focus === 'standing') {
      const elbow = parseNum(
        input.measuredElbowCm,
        'Standing elbow height',
        { min: 50, max: 160 }
      );
      if (!elbow.ok) errors.measuredElbowCm = elbow.error;
    }
  }

  if (input.focus === 'sitting') {
    const seat = parseNum(input.seatHeightCm, 'Seat height from floor (cm)', {
      min: 20,
      max: 80,
    });
    if (!seat.ok) errors.seatHeightCm = seat.error;
    const elbow = parseNum(
      input.seatedElbowAboveSeatCm,
      'Seated elbow above seat (cm)',
      { min: 5, max: 50 }
    );
    if (!elbow.ok) errors.seatedElbowAboveSeatCm = elbow.error;
  }

  if (input.focus === 'calories' || input.showSchedule) {
    const wMax = input.weightUnit === 'kg' ? 300 : 660;
    const w = parseNum(input.weightValue, 'Body weight', {
      min: 0.01,
      max: wMax,
    });
    if (!w.ok) errors.weightValue = w.error;
  }

  if (input.focus === 'calories') {
    const t = parseNum(input.standingDuration, 'Hours spent standing', {
      min: 0,
      max: 24,
    });
    if (!t.ok) errors.standingDuration = t.error;
  }

  if (input.showSchedule) {
    const work = parseNum(input.workdayHours, 'Workday hours', {
      min: 0.1,
      max: 24,
    });
    if (!work.ok) errors.workdayHours = work.error;
    const stand = parseNum(input.scheduleStandingHours, 'Standing hours', {
      min: 0,
      max: 24,
    });
    if (!stand.ok) errors.scheduleStandingHours = stand.error;
    const sit = parseNum(input.scheduleSittingHours, 'Sitting hours', {
      min: 0,
      max: 24,
    });
    if (!sit.ok) errors.scheduleSittingHours = sit.error;
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateStandingDeskHeight(
  input: StandingDeskHeightInput
): {
  errors: StandingDeskHeightFieldErrors;
  result: StandingDeskHeightResult | null;
} {
  const { ok, errors } = validateStandingDeskHeightInputs(input);
  if (!ok) return { errors, result: null };

  try {
    const statureCm =
      input.heightUnit === 'ftin'
        ? heightToCm(
            0,
            'ftin',
            Number(input.heightFt),
            Number(input.heightIn)
          )
        : heightToCm(Number(input.heightValue), input.heightUnit);

    if (statureCm <= 0) {
      return {
        errors: { heightValue: 'Height must be positive.' },
        result: null,
      };
    }

    const measuredElbow =
      input.method === 'measured-elbow' && input.measuredElbowCm.trim()
        ? heightToCm(
            Number(input.measuredElbowCm),
            input.measuredElbowUnit === 'ftin' ? 'cm' : input.measuredElbowUnit
          )
        : undefined;

    const weightKg =
      input.weightValue.trim() !== ''
        ? weightToKg(Number(input.weightValue), input.weightUnit)
        : undefined;

    const hoursStanding =
      input.standingDuration.trim() !== ''
        ? durationToHours(
            Number(input.standingDuration),
            input.standingDurationUnit
          )
        : undefined;

    const result = computeStandingDeskHeight({
      focus: input.focus,
      statureCm,
      heightIncludesShoes: input.heightIncludesShoes,
      shoeHeightCm: Number(input.shoeHeightCm || 0),
      method: input.method,
      measuredElbowCm: measuredElbow,
      personalAdjustmentCm: Number(input.personalAdjustmentCm || 0),
      seatHeightCm:
        input.focus === 'sitting' || input.focus === 'standing'
          ? Number(input.seatHeightCm || 0)
          : undefined,
      seatedElbowAboveSeatCm:
        input.focus === 'sitting' || input.focus === 'standing'
          ? Number(input.seatedElbowAboveSeatCm || 0)
          : undefined,
      sittingAdjustmentCm: Number(input.sittingAdjustmentCm || 0),
      weightKg,
      hoursStanding:
        input.focus === 'calories' || weightKg != null
          ? hoursStanding
          : undefined,
      showSchedule: input.showSchedule,
      workdayHours: input.showSchedule
        ? Number(input.workdayHours)
        : undefined,
      scheduleStandingHours: input.showSchedule
        ? Number(input.scheduleStandingHours)
        : undefined,
      scheduleSittingHours: input.showSchedule
        ? Number(input.scheduleSittingHours)
        : undefined,
      breakHours: input.showSchedule ? Number(input.breakHours || 0) : undefined,
    });

    return { errors: {}, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
