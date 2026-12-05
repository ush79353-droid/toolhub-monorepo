import {
  calculateSleepDebt,
  durationToHours,
  parseClockToMinutes,
  sleptHoursBetween,
} from './calculation';
import {
  WEEKDAYS,
  type SleepDebtFieldErrors,
  type SleepDebtInput,
  type SleepDebtResult,
  type Weekday,
} from './types';

export interface SleepDebtValidation {
  isValid: boolean;
  errors: SleepDebtFieldErrors;
  result: SleepDebtResult | null;
}

function parseNonNegNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim();
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

const DISCLAIMER =
  'Educational weekly sleep-debt arithmetic only. Not a diagnosis, mortality prediction, or substitute for clinical advice.';

export function validateSleepDebtInput(
  input: SleepDebtInput,
): SleepDebtValidation {
  const errors: SleepDebtFieldErrors = {};
  const dayHours = {} as Record<Weekday, number | null>;

  for (const day of WEEKDAYS) {
    const parsed = parseNonNegNumber(input.days[day]);
    if (parsed.invalid) {
      errors[day] = 'Enter a non-negative number or leave blank.';
      dayHours[day] = null;
    } else if (parsed.blank) {
      dayHours[day] = null;
    } else {
      const hours = durationToHours(parsed.value!, input.dayUnit);
      if (hours > 24) {
        errors[day] = 'A single night cannot exceed 24 hours.';
        dayHours[day] = null;
      } else {
        dayHours[day] = hours;
      }
    }
  }

  const desired = parseNonNegNumber(input.desiredSleep);
  let desiredHours = 7.5;
  if (desired.blank || desired.invalid || desired.value === null) {
    errors.desiredSleep = 'Enter desired sleep (≥ 0).';
  } else {
    desiredHours = durationToHours(desired.value, input.desiredUnit);
    if (desiredHours <= 0 || desiredHours > 24) {
      errors.desiredSleep = 'Desired sleep should be between 0 and 24 hours.';
    }
  }

  const bedRaw = input.bedtime.trim();
  const wakeRaw = input.wakeTime.trim();
  let helperHours: number | null = null;
  if (bedRaw || wakeRaw) {
    const bed = parseClockToMinutes(input.bedtime);
    const wake = parseClockToMinutes(input.wakeTime);
    if (!bedRaw || bed === null) {
      errors.bedtime = 'Enter bedtime as HH:MM (24-hour).';
    }
    if (!wakeRaw || wake === null) {
      errors.wakeTime = 'Enter wake time as HH:MM (24-hour).';
    }
    if (bed != null && wake != null) {
      helperHours = sleptHoursBetween(bed, wake);
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const calc = calculateSleepDebt({
    dayHours,
    desiredHoursPerNight: desiredHours,
    helperHours,
  });

  if (!calc.hasAnyDay && helperHours == null) {
    return { isValid: false, errors: {}, result: null };
  }

  return {
    isValid: true,
    errors: {},
    result: {
      hasWeeklyData: calc.hasAnyDay,
      averageHoursPerDay: calc.averageHoursPerDay,
      weeklyActualHours: calc.weeklyActualHours,
      weeklyRequiredHours: calc.weeklyRequiredHours,
      sleepDebtHours: calc.sleepDebtHours,
      isSurplus: calc.isSurplus,
      helperHours: calc.helperHours,
      disclaimer: DISCLAIMER,
    },
  };
}
