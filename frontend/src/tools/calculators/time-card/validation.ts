import { calculateTimeCard, parseClockToMinutes } from './calculation';
import type {
  TimeCardFieldErrors,
  TimeCardInput,
  TimeCardResult,
  WorkDay,
} from './types';

function parseNonNegNumber(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === '') return { value: null };
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return { value: null, error: `${label} must be a number.` };
  if (n < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value: n };
}

export function evaluateTimeCard(input: TimeCardInput): {
  errors: TimeCardFieldErrors;
  result: TimeCardResult | null;
} {
  const errors: TimeCardFieldErrors = {};
  const dayErrors: Partial<Record<WorkDay, string>> = {};

  let sharedBreak: number | null = null;
  if (input.breakMode === 'same') {
    const parsed = parseNonNegNumber(input.sharedBreakMinutes, 'Break');
    if (parsed.error) errors.sharedBreakMinutes = parsed.error;
    else if (parsed.value == null) {
      // empty shared break → treat as 0 when times present
      sharedBreak = 0;
    } else {
      sharedBreak = Math.round(parsed.value);
    }
  }

  const rateParsed = parseNonNegNumber(input.hourlyRate, 'Hourly rate');
  if (input.payEnabled) {
    if (rateParsed.error) errors.hourlyRate = rateParsed.error;
    else if (rateParsed.value == null) {
      errors.hourlyRate = 'Enter an hourly rate to estimate pay.';
    }
  }

  const weeklyTh = parseNonNegNumber(
    input.weeklyThresholdHours,
    'Weekly overtime threshold'
  );
  if (input.payEnabled && input.overtimeEnabled) {
    if (weeklyTh.error) errors.weeklyThresholdHours = weeklyTh.error;
    else if (weeklyTh.value == null) {
      errors.weeklyThresholdHours = 'Enter a weekly overtime threshold.';
    }
  }

  const dailyTh = parseNonNegNumber(
    input.dailyThresholdHours,
    'Daily overtime threshold'
  );
  if (
    input.payEnabled &&
    input.overtimeEnabled &&
    (input.overtimeMode === 'daily' || input.overtimeMode === 'combined')
  ) {
    if (dailyTh.error) errors.dailyThresholdHours = dailyTh.error;
    else if (dailyTh.value == null) {
      errors.dailyThresholdHours = 'Enter a daily overtime threshold.';
    }
  }

  const otMult = parseNonNegNumber(
    input.overtimeMultiplier,
    'Overtime multiplier'
  );
  if (input.payEnabled && input.overtimeEnabled) {
    if (otMult.error) errors.overtimeMultiplier = otMult.error;
    else if (otMult.value == null || otMult.value <= 0) {
      errors.overtimeMultiplier = 'Overtime multiplier must be greater than zero.';
    }
  }

  const dtTh = parseNonNegNumber(
    input.doubleTimeThresholdHours,
    'Double-time threshold'
  );
  const dtMult = parseNonNegNumber(
    input.doubleTimeMultiplier,
    'Double-time multiplier'
  );
  if (input.payEnabled && input.overtimeEnabled && input.doubleTimeEnabled) {
    if (dtTh.error) errors.doubleTimeThresholdHours = dtTh.error;
    else if (dtTh.value == null) {
      errors.doubleTimeThresholdHours = 'Enter a double-time threshold.';
    }
    if (dtMult.error) errors.doubleTimeMultiplier = dtMult.error;
    else if (dtMult.value == null || dtMult.value <= 0) {
      errors.doubleTimeMultiplier = 'Double-time multiplier must be greater than zero.';
    }
  }

  let anyEnabledWithTimes = false;
  for (const day of input.days) {
    if (!day.enabled) continue;
    for (const shift of day.shifts) {
      const hasStart = shift.startTime.trim() !== '';
      const hasEnd = shift.endTime.trim() !== '';
      if (!hasStart && !hasEnd) continue;
      anyEnabledWithTimes = true;
      if (!hasStart || !hasEnd) {
        dayErrors[day.day] = 'Enter both start and end times.';
        continue;
      }
      if (
        parseClockToMinutes(shift.startTime) == null ||
        parseClockToMinutes(shift.endTime) == null
      ) {
        dayErrors[day.day] = 'Use a valid HH:MM clock time.';
      }
      if (input.breakMode === 'varies') {
        const br = parseNonNegNumber(shift.unpaidBreakMinutes, 'Break');
        if (br.error) dayErrors[day.day] = br.error;
      }
    }
  }

  if (Object.keys(dayErrors).length > 0) {
    errors.days = dayErrors;
  }

  const blocking =
    Boolean(errors.sharedBreakMinutes) ||
    Boolean(errors.hourlyRate) ||
    Boolean(errors.weeklyThresholdHours) ||
    Boolean(errors.dailyThresholdHours) ||
    Boolean(errors.overtimeMultiplier) ||
    Boolean(errors.doubleTimeThresholdHours) ||
    Boolean(errors.doubleTimeMultiplier) ||
    Boolean(errors.days);

  if (blocking && !anyEnabledWithTimes && !input.payEnabled) {
    return { errors, result: null };
  }

  if (blocking && Object.keys(dayErrors).length > 0) {
    // Still compute what we can for UX, but mark errors
  }

  const weeklyThresholdMinutes =
    weeklyTh.value != null ? Math.round(weeklyTh.value * 60) : 40 * 60;
  const dailyThresholdMinutes =
    dailyTh.value != null ? Math.round(dailyTh.value * 60) : null;
  const doubleTimeThresholdMinutes =
    dtTh.value != null ? Math.round(dtTh.value * 60) : null;

  const result = calculateTimeCard({
    days: input.days,
    breakMode: input.breakMode,
    sharedBreakMinutes: sharedBreak,
    payEnabled: input.payEnabled && rateParsed.value != null && !errors.hourlyRate,
    hourlyRate: rateParsed.value,
    currency: input.currency,
    overtimeEnabled: input.overtimeEnabled,
    overtimeMode: input.overtimeMode,
    weeklyThresholdMinutes,
    dailyThresholdMinutes,
    overtimeMultiplier: otMult.value ?? 1.5,
    doubleTimeEnabled: input.doubleTimeEnabled,
    doubleTimeThresholdMinutes,
    doubleTimeMultiplier: dtMult.value ?? 2,
    payPeriod: input.payPeriod,
  });

  if (result.days.some((d) => d.enabled && d.error)) {
    const fromResult: Partial<Record<WorkDay, string>> = {
      ...dayErrors,
    };
    for (const d of result.days) {
      if (d.enabled && d.error) fromResult[d.day] = d.error;
    }
    errors.days = fromResult;
  }

  const hasFatalDayError = result.days.some((d) => d.enabled && d.error);
  if (hasFatalDayError && result.totalPaidMinutes === 0) {
    return { errors, result: null };
  }

  return { errors, result };
}
