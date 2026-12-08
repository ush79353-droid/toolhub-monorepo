import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  MODEL_NOTE,
  WEEKDAY_LABEL,
  WORK_DAYS,
  type DayCardInput,
  type DayResult,
  type OvertimeMode,
  type PayPeriod,
  type ShiftResult,
  type TimeCardInput,
  type TimeCardResult,
  type WorkDay,
  type WorkShiftInput,
} from './types';

const MINUTES_PER_DAY = 24 * 60;

/** Parse HH:MM (24h) to minutes from midnight. */
export function parseClockToMinutes(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const match = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return null;
  }
  return hours * 60 + minutes;
}

export function formatMinutesHm(totalMinutes: number): string {
  const sign = totalMinutes < 0 ? '-' : '';
  const abs = Math.abs(Math.round(totalMinutes));
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `${sign}${h}h ${String(m).padStart(2, '0')}m`;
}

export function formatMinutesColon(totalMinutes: number): string {
  const abs = Math.abs(Math.round(totalMinutes));
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  const sign = totalMinutes < 0 ? '-' : '';
  return `${sign}${h}:${String(m).padStart(2, '0')}`;
}

export function minutesToDecimalHours(minutes: number): number {
  return Math.round((minutes / 60) * 100) / 100;
}

export function decimalHoursToMinutes(decimalHours: number): number {
  return Math.round(decimalHours * 60);
}

export function formatDecimalHours(minutes: number): string {
  return minutesToDecimalHours(minutes).toFixed(2);
}

export function formatClockDisplay(
  hhmm: string,
  clockFormat: '12h' | '24h'
): string {
  const mins = parseClockToMinutes(hhmm);
  if (mins == null) return hhmm;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  if (clockFormat === '24h') {
    return `${String(h24).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

/**
 * Gross shift minutes. Same clock times → 0 unless endsNextDay (then 24h).
 * End before start without overnight flag → treat as overnight (ends next day).
 */
export function shiftGrossMinutes(
  startTime: string,
  endTime: string,
  endsNextDay: boolean
): number | null {
  const start = parseClockToMinutes(startTime);
  const end = parseClockToMinutes(endTime);
  if (start == null || end == null) return null;

  if (start === end) {
    return endsNextDay ? MINUTES_PER_DAY : 0;
  }

  if (end > start) {
    const sameDay = end - start;
    return endsNextDay ? sameDay + MINUTES_PER_DAY : sameDay;
  }

  // end < start → overnight
  return MINUTES_PER_DAY - start + end;
}

export function computeShift(
  shift: WorkShiftInput,
  breakOverrideMinutes: number | null
): ShiftResult {
  const gross = shiftGrossMinutes(
    shift.startTime,
    shift.endTime,
    shift.endsNextDay
  );
  if (gross == null) {
    return {
      id: shift.id,
      grossMinutes: 0,
      breakMinutes: 0,
      paidMinutes: 0,
      overnight: false,
      error: 'Enter valid start and end times (HH:MM).',
    };
  }

  const start = parseClockToMinutes(shift.startTime)!;
  const end = parseClockToMinutes(shift.endTime)!;
  const overnight = end < start || (shift.endsNextDay && start !== end);

  let breakMinutes: number;
  if (breakOverrideMinutes != null) {
    breakMinutes = breakOverrideMinutes;
  } else {
    const raw = shift.unpaidBreakMinutes.trim();
    if (raw === '') {
      breakMinutes = 0;
    } else {
      const parsed = Number(raw);
      if (!Number.isFinite(parsed) || parsed < 0) {
        return {
          id: shift.id,
          grossMinutes: gross,
          breakMinutes: 0,
          paidMinutes: 0,
          overnight,
          error: 'Break minutes must be zero or a positive number.',
        };
      }
      breakMinutes = Math.round(parsed);
    }
  }

  if (breakMinutes > gross) {
    return {
      id: shift.id,
      grossMinutes: gross,
      breakMinutes,
      paidMinutes: 0,
      overnight,
      error: 'Break cannot exceed shift length.',
    };
  }

  return {
    id: shift.id,
    grossMinutes: gross,
    breakMinutes,
    paidMinutes: gross - breakMinutes,
    overnight,
  };
}

function intervalsOverlap(
  aStart: number,
  aEnd: number,
  bStart: number,
  bEnd: number
): boolean {
  return aStart < bEnd && bStart < aEnd;
}

/** Detect overlapping shifts within a day (same calendar span, overnight expanded). */
export function shiftsOverlap(shifts: WorkShiftInput[]): boolean {
  const ranges: Array<{ start: number; end: number }> = [];
  for (const shift of shifts) {
    const start = parseClockToMinutes(shift.startTime);
    const end = parseClockToMinutes(shift.endTime);
    if (start == null || end == null) continue;
    const gross = shiftGrossMinutes(
      shift.startTime,
      shift.endTime,
      shift.endsNextDay
    );
    if (gross == null || gross <= 0) continue;
    const endAbs = start + gross;
    // Normalize to continuous timeline from start
    ranges.push({ start, end: endAbs });
  }
  for (let i = 0; i < ranges.length; i++) {
    for (let j = i + 1; j < ranges.length; j++) {
      if (
        intervalsOverlap(
          ranges[i].start,
          ranges[i].end,
          ranges[j].start,
          ranges[j].end
        )
      ) {
        return true;
      }
    }
  }
  return false;
}

export function computeDay(
  day: DayCardInput,
  breakMode: 'same' | 'varies',
  sharedBreakMinutes: number | null
): DayResult {
  const label = WEEKDAY_LABEL[day.day];
  if (!day.enabled) {
    return {
      day: day.day,
      enabled: false,
      label,
      grossMinutes: 0,
      breakMinutes: 0,
      paidMinutes: 0,
      decimalHours: 0,
      dailyOvertimeMinutes: 0,
      shifts: [],
    };
  }

  const activeShifts = day.shifts;
  if (activeShifts.length === 0) {
    return {
      day: day.day,
      enabled: true,
      label,
      grossMinutes: 0,
      breakMinutes: 0,
      paidMinutes: 0,
      decimalHours: 0,
      dailyOvertimeMinutes: 0,
      shifts: [],
      error: 'Add at least one shift.',
    };
  }

  if (activeShifts.length > 1 && shiftsOverlap(activeShifts)) {
    return {
      day: day.day,
      enabled: true,
      label,
      grossMinutes: 0,
      breakMinutes: 0,
      paidMinutes: 0,
      decimalHours: 0,
      dailyOvertimeMinutes: 0,
      shifts: [],
      error: 'Shifts overlap—adjust times so intervals do not double-count.',
    };
  }

  const shiftResults: ShiftResult[] = [];
  let gross = 0;
  let breaks = 0;
  let paid = 0;
  let dayError: string | undefined;

  for (const shift of activeShifts) {
    // Same-break mode: apply shared break once to the first shift only when single shift;
    // with multiple shifts, split is awkward—apply shared break only on first shift.
    let breakOverride: number | null = null;
    if (breakMode === 'same' && sharedBreakMinutes != null) {
      const isFirst = shiftResults.length === 0;
      breakOverride = isFirst ? sharedBreakMinutes : 0;
    }
    const result = computeShift(shift, breakOverride);
    shiftResults.push(result);
    if (result.error) {
      dayError = result.error;
    }
    gross += result.grossMinutes;
    breaks += result.breakMinutes;
    paid += result.paidMinutes;
  }

  return {
    day: day.day,
    enabled: true,
    label,
    grossMinutes: gross,
    breakMinutes: breaks,
    paidMinutes: paid,
    decimalHours: minutesToDecimalHours(paid),
    dailyOvertimeMinutes: 0,
    shifts: shiftResults,
    error: dayError,
  };
}

export interface OvertimeSplit {
  regularMinutes: number;
  overtimeMinutes: number;
  doubleTimeMinutes: number;
  days: DayResult[];
}

/**
 * Split paid minutes into regular / OT / double-time without double-counting.
 * Daily OT (and optional daily double-time) applied first; weekly OT on remaining regular.
 */
export function splitOvertime(
  dayResults: DayResult[],
  options: {
    enabled: boolean;
    mode: OvertimeMode;
    weeklyThresholdMinutes: number;
    dailyThresholdMinutes: number | null;
    doubleTimeEnabled: boolean;
    doubleTimeThresholdMinutes: number | null;
  }
): OvertimeSplit {
  const days = dayResults.map((d) => ({ ...d }));

  if (!options.enabled) {
    const paid = days.reduce((s, d) => s + d.paidMinutes, 0);
    return {
      regularMinutes: paid,
      overtimeMinutes: 0,
      doubleTimeMinutes: 0,
      days,
    };
  }

  let dailyOtTotal = 0;
  let dailyDtTotal = 0;
  let remainingForWeekly = 0;

  const useDaily =
    options.mode === 'daily' || options.mode === 'combined';
  const useWeekly =
    options.mode === 'weekly' || options.mode === 'combined';

  for (const day of days) {
    if (!day.enabled) continue;
    let paid = day.paidMinutes;
    let dt = 0;
    let ot = 0;

    if (
      useDaily &&
      options.doubleTimeEnabled &&
      options.doubleTimeThresholdMinutes != null &&
      options.doubleTimeThresholdMinutes > 0 &&
      paid > options.doubleTimeThresholdMinutes
    ) {
      dt = paid - options.doubleTimeThresholdMinutes;
      paid = options.doubleTimeThresholdMinutes;
    }

    if (
      useDaily &&
      options.dailyThresholdMinutes != null &&
      options.dailyThresholdMinutes > 0 &&
      paid > options.dailyThresholdMinutes
    ) {
      ot = paid - options.dailyThresholdMinutes;
      paid = options.dailyThresholdMinutes;
    }

    day.dailyOvertimeMinutes = ot + dt;
    dailyOtTotal += ot;
    dailyDtTotal += dt;
    remainingForWeekly += paid;
  }

  let weeklyOt = 0;
  let regular = remainingForWeekly;

  if (useWeekly && options.weeklyThresholdMinutes >= 0) {
    if (remainingForWeekly > options.weeklyThresholdMinutes) {
      weeklyOt = remainingForWeekly - options.weeklyThresholdMinutes;
      regular = options.weeklyThresholdMinutes;
    }
  }

  // Mode daily-only: ignore weekly
  if (options.mode === 'daily') {
    weeklyOt = 0;
    regular = remainingForWeekly;
  }

  // Mode weekly-only: ignore daily splits already applied — recompute from total
  if (options.mode === 'weekly') {
    const totalPaid = dayResults.reduce((s, d) => s + d.paidMinutes, 0);
    dailyOtTotal = 0;
    dailyDtTotal = 0;
    for (const day of days) day.dailyOvertimeMinutes = 0;

    if (
      options.doubleTimeEnabled &&
      options.doubleTimeThresholdMinutes != null &&
      // weekly double-time: hours beyond a higher weekly threshold
      totalPaid > options.doubleTimeThresholdMinutes &&
      options.doubleTimeThresholdMinutes > options.weeklyThresholdMinutes
    ) {
      const dt = totalPaid - options.doubleTimeThresholdMinutes;
      const ot = Math.max(
        0,
        options.doubleTimeThresholdMinutes - options.weeklyThresholdMinutes
      );
      const reg = Math.min(totalPaid, options.weeklyThresholdMinutes);
      return {
        regularMinutes: reg,
        overtimeMinutes: ot,
        doubleTimeMinutes: dt,
        days,
      };
    }

    if (totalPaid > options.weeklyThresholdMinutes) {
      return {
        regularMinutes: options.weeklyThresholdMinutes,
        overtimeMinutes: totalPaid - options.weeklyThresholdMinutes,
        doubleTimeMinutes: 0,
        days,
      };
    }
    return {
      regularMinutes: totalPaid,
      overtimeMinutes: 0,
      doubleTimeMinutes: 0,
      days,
    };
  }

  return {
    regularMinutes: regular,
    overtimeMinutes: dailyOtTotal + weeklyOt,
    doubleTimeMinutes: dailyDtTotal,
    days,
  };
}

export function computePayroll(
  regularMinutes: number,
  overtimeMinutes: number,
  doubleTimeMinutes: number,
  hourlyRate: number,
  overtimeMultiplier: number,
  doubleTimeMultiplier: number
): {
  regularPay: number;
  overtimePay: number;
  doubleTimePay: number;
  totalGrossPay: number;
} {
  const regularPay = (regularMinutes / 60) * hourlyRate;
  const overtimePay =
    (overtimeMinutes / 60) * hourlyRate * overtimeMultiplier;
  const doubleTimePay =
    (doubleTimeMinutes / 60) * hourlyRate * doubleTimeMultiplier;
  return {
    regularPay,
    overtimePay,
    doubleTimePay,
    totalGrossPay: regularPay + overtimePay + doubleTimePay,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function calculateTimeCard(input: {
  days: DayCardInput[];
  breakMode: 'same' | 'varies';
  sharedBreakMinutes: number | null;
  payEnabled: boolean;
  hourlyRate: number | null;
  currency: SupportedCurrency;
  overtimeEnabled: boolean;
  overtimeMode: OvertimeMode;
  weeklyThresholdMinutes: number;
  dailyThresholdMinutes: number | null;
  overtimeMultiplier: number;
  doubleTimeEnabled: boolean;
  doubleTimeThresholdMinutes: number | null;
  doubleTimeMultiplier: number;
  payPeriod: PayPeriod;
}): TimeCardResult {
  const dayResults = input.days.map((day) =>
    computeDay(day, input.breakMode, input.sharedBreakMinutes)
  );

  const hasDayErrors = dayResults.some((d) => d.enabled && d.error);
  const paidPerWeek = dayResults.reduce((s, d) => s + d.paidMinutes, 0);
  const grossPerWeek = dayResults.reduce((s, d) => s + d.grossMinutes, 0);
  const breakPerWeek = dayResults.reduce((s, d) => s + d.breakMinutes, 0);

  const weekCount = input.payPeriod === 'biweekly' ? 2 : 1;

  const split = splitOvertime(dayResults, {
    enabled: input.overtimeEnabled && input.payEnabled,
    mode: input.overtimeMode,
    weeklyThresholdMinutes: input.weeklyThresholdMinutes,
    dailyThresholdMinutes: input.dailyThresholdMinutes,
    doubleTimeEnabled: input.doubleTimeEnabled,
    doubleTimeThresholdMinutes: input.doubleTimeThresholdMinutes,
  });

  // Biweekly with identical weeks: OT each week, then sum
  const regularMinutes = split.regularMinutes * weekCount;
  const overtimeMinutes = split.overtimeMinutes * weekCount;
  const doubleTimeMinutes = split.doubleTimeMinutes * weekCount;
  const totalPaidMinutes = paidPerWeek * weekCount;
  const totalGrossMinutes = grossPerWeek * weekCount;
  const totalBreakMinutes = breakPerWeek * weekCount;

  let regularPay: number | null = null;
  let overtimePay: number | null = null;
  let doubleTimePay: number | null = null;
  let totalGrossPay: number | null = null;

  if (input.payEnabled && input.hourlyRate != null && !hasDayErrors) {
    const pay = computePayroll(
      regularMinutes,
      overtimeMinutes,
      doubleTimeMinutes,
      input.hourlyRate,
      input.overtimeMultiplier,
      input.doubleTimeMultiplier
    );
    regularPay = pay.regularPay;
    overtimePay = pay.overtimePay;
    doubleTimePay = pay.doubleTimePay;
    totalGrossPay = pay.totalGrossPay;
  }

  const explanation = buildExplanation({
    totalPaidMinutes,
    totalBreakMinutes,
    weekCount,
    payEnabled: input.payEnabled,
    overtimeEnabled: input.overtimeEnabled && input.payEnabled,
    regularMinutes,
    overtimeMinutes,
    doubleTimeMinutes,
    totalGrossPay,
    currency: input.currency,
    hasDayErrors,
  });

  return {
    days: split.days,
    totalGrossMinutes,
    totalBreakMinutes,
    totalPaidMinutes,
    decimalHours: minutesToDecimalHours(totalPaidMinutes),
    regularMinutes,
    overtimeMinutes,
    doubleTimeMinutes,
    regularPay,
    overtimePay,
    doubleTimePay,
    totalGrossPay,
    currency: input.currency,
    payPeriod: input.payPeriod,
    weekCount,
    paidMinutesPerWeek: paidPerWeek,
    overtimeMode: input.overtimeMode,
    overtimeEnabled: input.overtimeEnabled && input.payEnabled,
    weeklyThresholdMinutes: input.weeklyThresholdMinutes,
    dailyThresholdMinutes: input.dailyThresholdMinutes,
    overtimeMultiplier: input.overtimeMultiplier,
    doubleTimeMultiplier: input.doubleTimeMultiplier,
    explanation,
    modelNote: MODEL_NOTE,
  };
}

function buildExplanation(opts: {
  totalPaidMinutes: number;
  totalBreakMinutes: number;
  weekCount: number;
  payEnabled: boolean;
  overtimeEnabled: boolean;
  regularMinutes: number;
  overtimeMinutes: number;
  doubleTimeMinutes: number;
  totalGrossPay: number | null;
  currency: SupportedCurrency;
  hasDayErrors: boolean;
}): string {
  if (opts.hasDayErrors) {
    return 'Fix the highlighted day or shift errors to refresh totals.';
  }
  if (opts.totalPaidMinutes <= 0 && opts.totalBreakMinutes <= 0) {
    return 'Enter clock-in and clock-out times for enabled workdays.';
  }
  let text = `Your total paid working time is ${formatMinutesHm(opts.totalPaidMinutes)}`;
  if (opts.weekCount === 2) {
    text += ' across two identical workweeks (biweekly estimate)';
  }
  text += ` after unpaid breaks (${formatMinutesHm(opts.totalBreakMinutes)} deducted).`;
  if (opts.payEnabled && opts.totalGrossPay != null) {
    text += ` Estimated gross pay is ${formatMoney(opts.totalGrossPay, opts.currency)}`;
    if (opts.overtimeEnabled) {
      text += ` (${formatMinutesHm(opts.regularMinutes)} regular`;
      if (opts.overtimeMinutes > 0) {
        text += `, ${formatMinutesHm(opts.overtimeMinutes)} overtime`;
      }
      if (opts.doubleTimeMinutes > 0) {
        text += `, ${formatMinutesHm(opts.doubleTimeMinutes)} double-time`;
      }
      text += ')';
    }
    text += '. Estimates only—not legal payroll advice.';
  }
  return text;
}

export function formatResultSummary(
  result: TimeCardResult,
  pageUrl: string
): string {
  const lines = [
    'Time Card Calculator',
    'Omega Calculators',
    '',
    ...result.days
      .filter((d) => d.enabled)
      .map(
        (d) =>
          `${d.label}: ${formatMinutesHm(d.paidMinutes)} (gross ${formatMinutesHm(d.grossMinutes)}, break ${formatMinutesHm(d.breakMinutes)})`
      ),
    '',
    `Total Paid Hours: ${formatMinutesHm(result.totalPaidMinutes)}`,
    `Decimal Hours: ${formatDecimalHours(result.totalPaidMinutes)}`,
    `Gross Shift Hours: ${formatMinutesHm(result.totalGrossMinutes)}`,
    `Unpaid Breaks: ${formatMinutesHm(result.totalBreakMinutes)}`,
  ];

  if (result.totalGrossPay != null || result.overtimeEnabled) {
    lines.push(
      '',
      `Regular Hours: ${formatDecimalHours(result.regularMinutes)}`,
      `Overtime Hours: ${formatDecimalHours(result.overtimeMinutes)}`
    );
    if (result.doubleTimeMinutes > 0) {
      lines.push(
        `Double-Time Hours: ${formatDecimalHours(result.doubleTimeMinutes)}`
      );
    }
    if (result.totalGrossPay != null) {
      lines.push(
        `Gross Pay: ${formatMoney(result.totalGrossPay, result.currency)}`
      );
    }
  }

  lines.push('', result.modelNote, '', pageUrl);
  return lines.join('\n');
}

export function timesheetCsv(result: TimeCardResult): string {
  const header = 'Day,Gross Hours,Unpaid Break,Paid Hours,Decimal Hours';
  const rows = result.days
    .filter((d) => d.enabled)
    .map(
      (d) =>
        `${d.label},${formatMinutesColon(d.grossMinutes)},${formatMinutesColon(d.breakMinutes)},${formatMinutesColon(d.paidMinutes)},${formatDecimalHours(d.paidMinutes)}`
    );
  rows.push(
    `Total,${formatMinutesColon(result.totalGrossMinutes)},${formatMinutesColon(result.totalBreakMinutes)},${formatMinutesColon(result.totalPaidMinutes)},${formatDecimalHours(result.totalPaidMinutes)}`
  );
  return [header, ...rows].join('\n');
}

export function applySharedBreakToDays(
  days: DayCardInput[],
  sharedBreakMinutes: string
): DayCardInput[] {
  return days.map((day) => ({
    ...day,
    shifts: day.shifts.map((shift, index) =>
      index === 0
        ? { ...shift, unpaidBreakMinutes: sharedBreakMinutes }
        : shift
    ),
  }));
}

export function copyDaySchedule(
  days: DayCardInput[],
  sourceDay: WorkDay
): DayCardInput[] {
  const source = days.find((d) => d.day === sourceDay);
  if (!source) return days;
  return days.map((day) => {
    if (day.day === sourceDay || !day.enabled) return day;
    return {
      ...day,
      shifts: source.shifts.map((s) => ({
        ...s,
        id: `s-${Math.random().toString(36).slice(2, 9)}`,
      })),
    };
  });
}

export function syncWeekendFlags(
  days: DayCardInput[],
  workingWeekends: boolean
): DayCardInput[] {
  return days.map((day) => {
    if (day.day !== 'saturday' && day.day !== 'sunday') return day;
    return { ...day, enabled: workingWeekends ? day.enabled || true : false };
  });
}

/** Ordered day list helper for UI. */
export function orderedDays(days: DayCardInput[]): DayCardInput[] {
  return WORK_DAYS.map(
    (key) => days.find((d) => d.day === key) ?? {
      day: key,
      enabled: false,
      shifts: [],
    }
  );
}
