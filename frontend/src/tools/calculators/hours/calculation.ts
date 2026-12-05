import {
  formatClockDisplay,
  minutesToDecimalHours,
  parseClockToMinutes,
  shiftGrossMinutes,
} from '../time-card/calculation';
import type {
  ConvertUnit,
  DaySchedule,
  DurationParts,
  HoursResult,
  WeekdayKey,
} from './types';
import {
  DISCLAIMER,
  MODEL_NOTE,
  WEEKDAY_KEYS,
  WEEKDAY_LABELS,
} from './types';

export { parseClockToMinutes, formatClockDisplay, minutesToDecimalHours };

const DAY_MIN = 24 * 60;

export function timeToMinutes(hours: number, minutes: number): number {
  return Math.round(hours * 60) + Math.round(minutes);
}

export function minutesToParts(totalMinutes: number): DurationParts {
  const t = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(t / 60);
  const minutes = t % 60;
  return {
    totalMinutes: t,
    hours,
    minutes,
    decimalHours: minutesToDecimalHours(t),
    label: formatDurationLabel(hours, minutes),
  };
}

export function formatDurationLabel(hours: number, minutes: number): string {
  if (hours === 0) return `${minutes} minute${minutes === 1 ? '' : 's'}`;
  if (minutes === 0) return `${hours} hour${hours === 1 ? '' : 's'}`;
  return `${hours} hour${hours === 1 ? '' : 's'} ${minutes} minute${
    minutes === 1 ? '' : 's'
  }`;
}

export function formatMinutesOfDay(totalMinutes: number): string {
  const m = ((Math.round(totalMinutes) % DAY_MIN) + DAY_MIN) % DAY_MIN;
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

export function addHoursToTime(
  startHhMm: string,
  hours: number,
  minutes: number
): { clock: string; daysAhead: number; endMinutes: number } {
  const start = parseClockToMinutes(startHhMm);
  if (start == null) throw new Error('Invalid start time');
  const add = timeToMinutes(hours, minutes);
  const end = start + add;
  const daysAhead = Math.floor(end / DAY_MIN);
  const clock = formatMinutesOfDay(end);
  return { clock, daysAhead, endMinutes: end };
}

export function calculateTimeDifference(
  startHhMm: string,
  endHhMm: string,
  overnight = true
): number {
  const gross = shiftGrossMinutes(startHhMm, endHhMm, false);
  if (gross == null) throw new Error('Invalid times');
  if (gross === 0) {
    const s = parseClockToMinutes(startHhMm)!;
    const e = parseClockToMinutes(endHhMm)!;
    if (s === e) return 0;
  }
  if (!overnight) {
    const s = parseClockToMinutes(startHhMm)!;
    const e = parseClockToMinutes(endHhMm)!;
    if (e < s) throw new Error('End is before start');
    return e - s;
  }
  return shiftGrossMinutes(startHhMm, endHhMm, false)!;
}

export function convertHoursToMinutes(hours: number): number {
  return hours * 60;
}

export function convertHoursToSeconds(hours: number): number {
  return hours * 3600;
}

export function convertHoursToDays(hours: number): number {
  return hours / 24;
}

export function decimalHoursToTime(hours: number): {
  hours: number;
  minutes: number;
} {
  const total = Math.round(hours * 60);
  return { hours: Math.floor(total / 60), minutes: total % 60 };
}

export function timeToDecimalHours(hours: number, minutes: number): number {
  return minutesToDecimalHours(timeToMinutes(hours, minutes));
}

/** Normalize any convert source to decimal hours. */
export function toDecimalHours(
  unit: ConvertUnit,
  amount: number,
  hoursPart = 0,
  minutesPart = 0
): number {
  switch (unit) {
    case 'hours':
      return amount;
    case 'minutes':
      return amount / 60;
    case 'seconds':
      return amount / 3600;
    case 'days':
      return amount * 24;
    case 'hours-minutes':
      return timeToDecimalHours(hoursPart, minutesPart);
  }
}

export function fromDecimalHours(
  unit: ConvertUnit,
  decimalHours: number
): string {
  switch (unit) {
    case 'hours':
      return `${trimNum(decimalHours)} hours`;
    case 'minutes':
      return `${trimNum(decimalHours * 60)} minutes`;
    case 'seconds':
      return `${trimNum(decimalHours * 3600)} seconds`;
    case 'days':
      return `${trimNum(decimalHours / 24)} days`;
    case 'hours-minutes': {
      const p = decimalHoursToTime(decimalHours);
      return formatDurationLabel(p.hours, p.minutes);
    }
  }
}

function trimNum(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const s = n.toFixed(6).replace(/\.?0+$/, '');
  return s || '0';
}

export function calculateDailyWorkingHours(
  startTime: string,
  endTime: string,
  breakMinutes: number
): number {
  const gross = calculateTimeDifference(startTime, endTime, true);
  const net = gross - Math.max(0, Math.round(breakMinutes));
  if (net < 0) throw new Error('Break exceeds worked time');
  return net;
}

export function calculateWeeklyWorkingHours(
  schedules: Record<WeekdayKey, DaySchedule>
): {
  totalMinutes: number;
  days: { day: WeekdayKey; label: string; minutes: number }[];
} {
  const days: { day: WeekdayKey; label: string; minutes: number }[] = [];
  let totalMinutes = 0;
  for (const day of WEEKDAY_KEYS) {
    const sch = schedules[day];
    if (!sch.enabled) {
      days.push({ day, label: WEEKDAY_LABELS[day], minutes: 0 });
      continue;
    }
    const breakMin = Number(sch.breakMinutes);
    const mins = calculateDailyWorkingHours(
      sch.startTime,
      sch.endTime,
      Number.isFinite(breakMin) ? breakMin : 0
    );
    days.push({ day, label: WEEKDAY_LABELS[day], minutes: mins });
    totalMinutes += mins;
  }
  return { totalMinutes, days };
}

export function buildAddResult(
  start: string,
  hours: number,
  minutes: number
): HoursResult {
  const added = addHoursToTime(start, hours, minutes);
  const display = formatClockDisplay(added.clock, '12h');
  const dayNote =
    added.daysAhead === 0
      ? 'Same calendar day'
      : `${added.daysAhead} day${added.daysAhead === 1 ? '' : 's'} later`;
  return {
    mode: 'add',
    primaryLabel: display,
    secondaryLines: [
      `24h clock: ${added.clock}`,
      dayNote,
      `Added ${formatDurationLabel(Math.floor(timeToMinutes(hours, minutes) / 60), timeToMinutes(hours, minutes) % 60)}`,
    ],
    addResultClock: added.clock,
    addDaysAhead: added.daysAhead,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function buildConvertResult(
  from: ConvertUnit,
  to: ConvertUnit,
  amount: number,
  hoursPart: number,
  minutesPart: number
): HoursResult {
  const decimal = toDecimalHours(from, amount, hoursPart, minutesPart);
  const out = fromDecimalHours(to, decimal);
  return {
    mode: 'convert',
    primaryLabel: out,
    secondaryLines: [
      `As decimal hours: ${trimNum(decimal)}`,
      `As minutes: ${trimNum(decimal * 60)}`,
    ],
    convertValue: out,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function buildBetweenResult(
  start: string,
  end: string,
  overnight: boolean
): HoursResult {
  const mins = calculateTimeDifference(start, end, overnight);
  const d = minutesToParts(mins);
  return {
    mode: 'between',
    primaryLabel: d.label,
    secondaryLines: [
      `Decimal: ${d.decimalHours.toFixed(2)} hours`,
      `Total: ${d.totalMinutes} minutes`,
      `From ${formatClockDisplay(start, '12h')} to ${formatClockDisplay(end, '12h')}`,
    ],
    duration: d,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function buildWeeklyResult(
  schedules: Record<WeekdayKey, DaySchedule>
): HoursResult {
  const { totalMinutes, days } = calculateWeeklyWorkingHours(schedules);
  const d = minutesToParts(totalMinutes);
  return {
    mode: 'weekly',
    primaryLabel: d.label,
    secondaryLines: [
      `Decimal: ${d.decimalHours.toFixed(2)} hours`,
      `Total: ${d.totalMinutes} minutes`,
      ...days
        .filter((x) => x.minutes > 0)
        .map(
          (x) =>
            `${x.label}: ${minutesToParts(x.minutes).label}`
        ),
    ],
    duration: d,
    weeklyDays: days,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: HoursResult,
  pageUrl: string
): string {
  return [
    'Hours Calculator — Omega Calculators',
    '',
    `Mode: ${result.mode}`,
    `Result: ${result.primaryLabel}`,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
