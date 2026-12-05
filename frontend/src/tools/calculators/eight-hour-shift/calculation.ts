/**
 * 8-hour shift — pure minute-based schedule engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MINUTES_PER_DAY,
  MODEL_NOTE,
  WEEKDAY_KEYS,
  type BreakType,
  type EightHourShiftResult,
  type ShiftCalculationMode,
  type TimeFormat,
  type WeekdayKey,
} from './types';

export function convertHoursToMinutes(hours: number, minutes = 0): number {
  return Math.round(hours * 60) + Math.round(minutes);
}

export function convertMinutesToHours(totalMinutes: number): {
  hours: number;
  minutes: number;
} {
  const m = Math.round(totalMinutes);
  const sign = m < 0 ? -1 : 1;
  const abs = Math.abs(m);
  return { hours: sign * Math.floor(abs / 60), minutes: abs % 60 };
}

export function parseShiftTime(params: {
  hour: number;
  minute: number;
  period?: 'AM' | 'PM';
  timeFormat: TimeFormat;
}): number {
  let h = params.hour;
  const m = params.minute;
  if (!(m >= 0 && m < 60)) throw new Error('Invalid minute');
  if (params.timeFormat === '12-hour') {
    if (!(h >= 1 && h <= 12)) throw new Error('Invalid hour');
    const period = params.period ?? 'AM';
    if (h === 12) h = 0;
    if (period === 'PM') h += 12;
  } else {
    if (!(h >= 0 && h <= 23)) throw new Error('Invalid hour');
  }
  return h * 60 + m;
}

export function formatShiftTime(
  totalMinutesFromMidnight: number,
  timeFormat: TimeFormat
): string {
  const m = ((totalMinutesFromMidnight % MINUTES_PER_DAY) + MINUTES_PER_DAY) %
    MINUTES_PER_DAY;
  const hours24 = Math.floor(m / 60);
  const minutes = m % 60;
  const mm = String(minutes).padStart(2, '0');
  if (timeFormat === '24-hour') {
    return `${String(hours24).padStart(2, '0')}:${mm}`;
  }
  const period = hours24 >= 12 ? 'PM' : 'AM';
  let h12 = hours24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${mm} ${period}`;
}

export function formatDuration(totalMinutes: number): string {
  const { hours, minutes } = convertMinutesToHours(totalMinutes);
  if (hours === 0) return `${minutes} minute${minutes === 1 ? '' : 's'}`;
  if (minutes === 0) return `${hours} hour${hours === 1 ? '' : 's'}`;
  return `${hours}h ${minutes}m`;
}

export function calculateTotalBreakDuration(
  breaks: { durationMinutes: number }[]
): number {
  return breaks.reduce((s, b) => s + b.durationMinutes, 0);
}

export function calculatePaidBreakDuration(
  breaks: { durationMinutes: number; type: BreakType }[]
): number {
  return breaks
    .filter((b) => b.type === 'paid')
    .reduce((s, b) => s + b.durationMinutes, 0);
}

export function calculateUnpaidBreakDuration(
  breaks: { durationMinutes: number; type: BreakType }[]
): number {
  return breaks
    .filter((b) => b.type === 'unpaid')
    .reduce((s, b) => s + b.durationMinutes, 0);
}

export function calculatePaidWorkingDuration(
  mode: ShiftCalculationMode,
  enteredDurationMinutes: number,
  unpaidBreakMinutes: number
): number {
  if (mode === 'paid-working-hours') {
    return enteredDurationMinutes;
  }
  return enteredDurationMinutes - unpaidBreakMinutes;
}

export function calculateTotalElapsedDuration(
  mode: ShiftCalculationMode,
  enteredDurationMinutes: number,
  unpaidBreakMinutes: number
): number {
  if (mode === 'paid-working-hours') {
    return enteredDurationMinutes + unpaidBreakMinutes;
  }
  return enteredDurationMinutes;
}

export function calculateShiftEndTime(
  startMinutes: number,
  elapsedMinutes: number
): number {
  return startMinutes + elapsedMinutes;
}

export function calculateShiftDayOffset(endAbsoluteMinutes: number): number {
  return Math.floor(endAbsoluteMinutes / MINUTES_PER_DAY);
}

export function calculateOvernightShift(
  startMinutes: number,
  elapsedMinutes: number
): { endClockMinutes: number; dayOffset: number; endAbsolute: number } {
  const endAbsolute = calculateShiftEndTime(startMinutes, elapsedMinutes);
  const dayOffset = calculateShiftDayOffset(endAbsolute);
  const endClockMinutes =
    ((endAbsolute % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  return { endClockMinutes, dayOffset, endAbsolute };
}

export function addDaysIso(startDateIso: string, dayOffset: number): string | null {
  const t = startDateIso.trim();
  if (!t) return null;
  const d = new Date(`${t}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  d.setDate(d.getDate() + dayOffset);
  return d.toISOString().slice(0, 10);
}

export function calculateWeeklyWorkingHours(
  dailyPaidMinutes: number,
  workdays: number
): number {
  return dailyPaidMinutes * workdays;
}

export function calculateMonthlyWorkingHours(
  weeklyPaidMinutes: number
): number {
  // Illustrative: 52 weeks / 12 months
  return (weeklyPaidMinutes * 52) / 12;
}

export function calculateWeeklyBreakDuration(
  dailyUnpaidMinutes: number,
  workdays: number
): number {
  return dailyUnpaidMinutes * workdays;
}

export interface DayPlanInput {
  enabled: boolean;
  startMinutes: number;
  paidOrElapsedMinutes: number;
  unpaidBreakMinutes: number;
  mode: ShiftCalculationMode;
}

export function calculateShiftSchedule(days: DayPlanInput[]): {
  weeklyPaidMinutes: number;
  weeklyUnpaidBreakMinutes: number;
  weeklyElapsedMinutes: number;
  enabledDays: number;
} {
  let weeklyPaidMinutes = 0;
  let weeklyUnpaidBreakMinutes = 0;
  let weeklyElapsedMinutes = 0;
  let enabledDays = 0;
  for (const day of days) {
    if (!day.enabled) continue;
    enabledDays += 1;
    const unpaid = Math.max(0, day.unpaidBreakMinutes);
    const paid = calculatePaidWorkingDuration(
      day.mode,
      day.paidOrElapsedMinutes,
      unpaid
    );
    const elapsed = calculateTotalElapsedDuration(
      day.mode,
      day.paidOrElapsedMinutes,
      unpaid
    );
    weeklyPaidMinutes += paid;
    weeklyUnpaidBreakMinutes += unpaid;
    weeklyElapsedMinutes += elapsed;
  }
  return {
    weeklyPaidMinutes,
    weeklyUnpaidBreakMinutes,
    weeklyElapsedMinutes,
    enabledDays,
  };
}

export interface EightHourShiftCalcParams {
  startMinutes: number;
  startDate: string;
  enteredDurationMinutes: number;
  breaks: { durationMinutes: number; type: BreakType }[];
  calculationMode: ShiftCalculationMode;
  timeFormat: TimeFormat;
  includeWeekly: boolean;
  /** Simple weekly: workdays × same daily paid/elapsed as main shift */
  workdaysPerWeek: number;
  /** Detailed planner when provided */
  weekdayPlans: DayPlanInput[] | null;
}

export function calculateEightHourShift(
  params: EightHourShiftCalcParams
): EightHourShiftResult {
  const unpaidBreakMinutes = calculateUnpaidBreakDuration(params.breaks);
  const paidBreakMinutes = calculatePaidBreakDuration(params.breaks);
  const totalBreakMinutes = calculateTotalBreakDuration(params.breaks);

  const paidWorkingMinutes = calculatePaidWorkingDuration(
    params.calculationMode,
    params.enteredDurationMinutes,
    unpaidBreakMinutes
  );
  const totalElapsedMinutes = calculateTotalElapsedDuration(
    params.calculationMode,
    params.enteredDurationMinutes,
    unpaidBreakMinutes
  );

  const overnight = calculateOvernightShift(
    params.startMinutes,
    totalElapsedMinutes
  );

  const recommendations: string[] = [
    params.calculationMode === 'paid-working-hours'
      ? 'Mode: paid working hours — unpaid breaks extend the finish clock; paid breaks do not.'
      : 'Mode: total elapsed duration — unpaid breaks reduce paid working time inside the elapsed window.',
  ];
  if (overnight.dayOffset > 0) {
    recommendations.push(
      `Shift ends ${overnight.dayOffset} calendar day${overnight.dayOffset === 1 ? '' : 's'} after the start clock day.`
    );
  }
  if (paidWorkingMinutes < 0) {
    recommendations.push(
      'Paid working time is negative because unpaid breaks exceed elapsed duration—check inputs.'
    );
  }

  let weeklyPaidMinutes: number | null = null;
  let weeklyUnpaidBreakMinutes: number | null = null;
  let weeklyElapsedMinutes: number | null = null;
  let averageDailyPaidMinutes: number | null = null;
  let monthlyPaidMinutes: number | null = null;

  if (params.includeWeekly) {
    if (params.weekdayPlans) {
      const schedule = calculateShiftSchedule(params.weekdayPlans);
      weeklyPaidMinutes = schedule.weeklyPaidMinutes;
      weeklyUnpaidBreakMinutes = schedule.weeklyUnpaidBreakMinutes;
      weeklyElapsedMinutes = schedule.weeklyElapsedMinutes;
      averageDailyPaidMinutes =
        schedule.enabledDays > 0
          ? schedule.weeklyPaidMinutes / schedule.enabledDays
          : null;
    } else {
      weeklyPaidMinutes = calculateWeeklyWorkingHours(
        paidWorkingMinutes,
        params.workdaysPerWeek
      );
      weeklyUnpaidBreakMinutes = calculateWeeklyBreakDuration(
        unpaidBreakMinutes,
        params.workdaysPerWeek
      );
      weeklyElapsedMinutes = calculateWeeklyWorkingHours(
        totalElapsedMinutes,
        params.workdaysPerWeek
      );
      averageDailyPaidMinutes =
        params.workdaysPerWeek > 0 ? paidWorkingMinutes : null;
    }
    if (weeklyPaidMinutes != null) {
      monthlyPaidMinutes = calculateMonthlyWorkingHours(weeklyPaidMinutes);
    }
  }

  return {
    startTimeLabel: formatShiftTime(params.startMinutes, params.timeFormat),
    endTimeLabel: formatShiftTime(overnight.endClockMinutes, params.timeFormat),
    startDate: params.startDate.trim() || null,
    endDate: addDaysIso(params.startDate, overnight.dayOffset),
    dayOffset: overnight.dayOffset,
    paidWorkingMinutes,
    unpaidBreakMinutes,
    paidBreakMinutes,
    totalBreakMinutes,
    totalElapsedMinutes,
    calculationMode: params.calculationMode,
    weeklyPaidMinutes,
    weeklyUnpaidBreakMinutes,
    weeklyElapsedMinutes,
    averageDailyPaidMinutes,
    monthlyPaidMinutes,
    recommendations,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: EightHourShiftResult,
  pageUrl: string
): string {
  const lines = [
    '8-Hour Shift Calculator — Omega Calculators',
    '',
    `Shift start: ${result.startTimeLabel}${result.startDate ? ` (${result.startDate})` : ''}`,
    `Shift end: ${result.endTimeLabel}${
      result.dayOffset > 0
        ? ` (next day${result.dayOffset > 1 ? ` +${result.dayOffset - 1}` : ''}${result.endDate ? ` · ${result.endDate}` : ''})`
        : result.endDate
          ? ` (${result.endDate})`
          : ''
    }`,
    `Paid working time: ${formatDuration(result.paidWorkingMinutes)}`,
    `Unpaid break: ${formatDuration(result.unpaidBreakMinutes)}`,
    `Paid break: ${formatDuration(result.paidBreakMinutes)}`,
    `Total elapsed: ${formatDuration(result.totalElapsedMinutes)}`,
    `Calculation mode: ${
      result.calculationMode === 'paid-working-hours'
        ? 'Paid working hours'
        : 'Total elapsed duration'
    }`,
  ];
  if (result.weeklyPaidMinutes != null) {
    lines.push(`Weekly paid: ${formatDuration(result.weeklyPaidMinutes)}`);
    if (result.monthlyPaidMinutes != null) {
      lines.push(
        `Est. monthly paid (52/12): ${formatDuration(result.monthlyPaidMinutes)}`
      );
    }
  }
  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}

export { WEEKDAY_KEYS };
export type { WeekdayKey };
