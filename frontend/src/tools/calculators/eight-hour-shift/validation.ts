import {
  calculateEightHourShift,
  convertHoursToMinutes,
  parseShiftTime,
  type DayPlanInput,
} from './calculation';
import {
  WEEKDAY_KEYS,
  type EightHourShiftFieldErrors,
  type EightHourShiftInput,
  type EightHourShiftResult,
  type TimeFormat,
} from './types';

function parseNonNeg(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `${label} must be a number.` };
  }
  if (n < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value: n };
}

function parseNonNegInt(
  raw: string,
  label: string,
  required: boolean,
  max = 1_000_000
): { value: number | null; error?: string } {
  const base = parseNonNeg(raw, label, required);
  if (base.error || base.value === null) return base;
  if (!Number.isInteger(base.value)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  if (base.value > max) {
    return { value: null, error: `${label} is too large.` };
  }
  return base;
}

function durationToMinutes(
  amount: number,
  unit: 'hours' | 'minutes',
  extraMinutes = 0
): number {
  if (unit === 'hours') {
    return convertHoursToMinutes(amount, extraMinutes);
  }
  return Math.round(amount) + Math.round(extraMinutes);
}

export function evaluateEightHourShift(input: EightHourShiftInput): {
  errors: EightHourShiftFieldErrors;
  result: EightHourShiftResult | null;
} {
  const errors: EightHourShiftFieldErrors = {};

  const hour = parseNonNegInt(input.startHour, 'start hour', true, 23);
  if (hour.error) errors.startHour = hour.error;

  const minute = parseNonNegInt(input.startMinute, 'start minute', true, 59);
  if (minute.error) errors.startMinute = minute.error;

  if (
    input.timeFormat === '12-hour' &&
    hour.value != null &&
    (hour.value < 1 || hour.value > 12)
  ) {
    errors.startHour = 'Hour must be between 1 and 12 for 12-hour format.';
  }
  if (
    input.timeFormat === '24-hour' &&
    hour.value != null &&
    hour.value > 23
  ) {
    errors.startHour = 'Hour must be between 0 and 23 for 24-hour format.';
  }

  const durationAmount = parseNonNeg(
    input.durationAmount,
    'shift duration',
    true
  );
  if (durationAmount.error) errors.durationAmount = durationAmount.error;
  else if (durationAmount.value != null && !(durationAmount.value > 0)) {
    errors.durationAmount = 'Shift duration must be greater than zero.';
  }

  const extraMin = parseNonNegInt(
    input.durationExtraMinutes,
    'extra minutes',
    false,
    59
  );
  if (extraMin.error) errors.durationExtraMinutes = extraMin.error;

  const breaks: { durationMinutes: number; type: 'paid' | 'unpaid' }[] = [];
  if (input.useMultipleBreaks) {
    if (input.breaks.length === 0) {
      errors.breaks = 'Add at least one break or disable multiple breaks.';
    }
    input.breaks.forEach((b, i) => {
      const d = parseNonNeg(b.duration, `break ${i + 1} duration`, true);
      if (d.error) {
        errors.breaks = d.error;
      } else if (d.value != null) {
        breaks.push({
          durationMinutes: durationToMinutes(d.value, b.unit),
          type: b.type,
        });
      }
    });
  } else {
    const b = parseNonNeg(input.simpleBreakAmount, 'break duration', true);
    if (b.error) errors.simpleBreakAmount = b.error;
    else if (b.value != null) {
      breaks.push({
        durationMinutes: durationToMinutes(b.value, input.simpleBreakUnit),
        type: 'unpaid',
      });
    }
  }

  let workdays = 5;
  if (input.includeWeekly) {
    const w = parseNonNegInt(input.workdaysPerWeek, 'workdays per week', true, 7);
    if (w.error) errors.workdaysPerWeek = w.error;
    else if (w.value != null) {
      if (w.value < 1) {
        errors.workdaysPerWeek = 'Workdays must be at least 1 when weekly is enabled.';
      } else workdays = w.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    hour.value == null ||
    minute.value == null ||
    durationAmount.value == null
  ) {
    return { errors, result: null };
  }

  let startMinutes: number;
  try {
    startMinutes = parseShiftTime({
      hour: hour.value,
      minute: minute.value,
      period: input.startPeriod,
      timeFormat: input.timeFormat,
    });
  } catch {
    return {
      errors: { startHour: 'Invalid start time.' },
      result: null,
    };
  }

  const enteredDurationMinutes = durationToMinutes(
    durationAmount.value,
    input.durationUnit,
    extraMin.value ?? 0
  );

  const unpaid = breaks
    .filter((b) => b.type === 'unpaid')
    .reduce((s, b) => s + b.durationMinutes, 0);

  if (
    input.calculationMode === 'total-elapsed-duration' &&
    unpaid > enteredDurationMinutes
  ) {
    return {
      errors: {
        form: 'Unpaid breaks cannot exceed total elapsed shift duration.',
      },
      result: null,
    };
  }

  let weekdayPlans: DayPlanInput[] | null = null;
  if (input.includeWeekly && input.weeklyOpen) {
    // Use detailed planner only when weekly section is open and any day customized;
    // otherwise simple workdays × main shift.
    const anyEnabled = WEEKDAY_KEYS.some((k) => input.weekdays[k].enabled);
    if (anyEnabled) {
      weekdayPlans = [];
      for (const key of WEEKDAY_KEYS) {
        const day = input.weekdays[key];
        if (!day.enabled) {
          weekdayPlans.push({
            enabled: false,
            startMinutes: 0,
            paidOrElapsedMinutes: 0,
            unpaidBreakMinutes: 0,
            mode: input.calculationMode,
          });
          continue;
        }
        const dh = parseNonNeg(day.durationHours, `${key} hours`, true);
        const dm = parseNonNegInt(day.durationMinutes, `${key} minutes`, true, 59);
        const ub = parseNonNeg(
          day.unpaidBreakMinutes,
          `${key} unpaid break`,
          true
        );
        const sh = parseNonNegInt(day.startHour, `${key} start hour`, true, 23);
        const sm = parseNonNegInt(day.startMinute, `${key} start minute`, true, 59);
        if (dh.error || dm.error || ub.error || sh.error || sm.error) {
          errors.weekdays =
            dh.error || dm.error || ub.error || sh.error || sm.error;
          break;
        }
        try {
          const format: TimeFormat = input.timeFormat;
          const start = parseShiftTime({
            hour: sh.value!,
            minute: sm.value!,
            period: day.startPeriod,
            timeFormat: format,
          });
          weekdayPlans.push({
            enabled: true,
            startMinutes: start,
            paidOrElapsedMinutes: convertHoursToMinutes(
              dh.value!,
              dm.value!
            ),
            unpaidBreakMinutes: ub.value!,
            mode: input.calculationMode,
          });
        } catch {
          errors.weekdays = `Invalid start time for ${key}.`;
          break;
        }
      }
      if (errors.weekdays) {
        return { errors, result: null };
      }
    }
  }

  try {
    const result = calculateEightHourShift({
      startMinutes,
      startDate: input.startDate,
      enteredDurationMinutes,
      breaks,
      calculationMode: input.calculationMode,
      timeFormat: input.timeFormat,
      includeWeekly: input.includeWeekly,
      workdaysPerWeek: workdays,
      weekdayPlans,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
