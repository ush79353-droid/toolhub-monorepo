import type {
  AddBreakdown,
  ConvertBreakdown,
  ConvertField,
  MinuteInput,
  MinuteResult,
  ScalarUnit,
  TimeEntry,
} from './types';
import { DISCLAIMER, MODEL_NOTE, TIME_UNITS } from './types';

export type TimeUnit = ScalarUnit;

export function convertTime(
  value: number,
  fromUnit: TimeUnit,
  toUnit: TimeUnit
): number {
  if (!Number.isFinite(value)) return NaN;
  const seconds = value * TIME_UNITS[fromUnit];
  return seconds / TIME_UNITS[toUnit];
}

export function timeToSeconds(input: {
  hours: number;
  minutes: number;
  seconds: number;
}): number {
  return (
    input.hours * TIME_UNITS.hours +
    input.minutes * TIME_UNITS.minutes +
    input.seconds * TIME_UNITS.seconds
  );
}

export function secondsToTime(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const sign = totalSeconds < 0 ? -1 : 1;
  let rem = Math.round(Math.abs(totalSeconds));
  const hours = Math.floor(rem / 3600);
  rem %= 3600;
  const minutes = Math.floor(rem / 60);
  const seconds = rem % 60;
  return {
    hours: sign * hours,
    minutes: sign * minutes,
    seconds: sign * seconds,
  };
}

export function convertSecondsToMinutes(seconds: number): number {
  return seconds / TIME_UNITS.minutes;
}
export function convertSecondsToHours(seconds: number): number {
  return seconds / TIME_UNITS.hours;
}
export function convertSecondsToDays(seconds: number): number {
  return seconds / TIME_UNITS.days;
}
export function convertSecondsToWeeks(seconds: number): number {
  return seconds / TIME_UNITS.weeks;
}
export function convertSecondsToMonths(seconds: number): number {
  return seconds / TIME_UNITS.months;
}
export function convertSecondsToYears(seconds: number): number {
  return seconds / TIME_UNITS.years;
}

export function trimNum(n: number, maxFrac = 6): string {
  if (!Number.isFinite(n)) return '—';
  if (Number.isInteger(n)) return n.toLocaleString('en-US');
  const fixed = n.toFixed(maxFrac).replace(/\.?0+$/, '');
  const [whole, frac] = fixed.split('.');
  const wholeFmt = Number(whole).toLocaleString('en-US');
  return frac ? `${wholeFmt}.${frac}` : wholeFmt;
}

export function buildConvertBreakdown(totalSeconds: number): ConvertBreakdown {
  const hms = secondsToTime(totalSeconds);
  return {
    totalSeconds,
    hours: hms.hours,
    minutesPart: Math.abs(hms.minutes),
    secondsPart: Math.abs(hms.seconds),
    minutes: convertSecondsToMinutes(totalSeconds),
    seconds: totalSeconds,
    hoursScalar: convertSecondsToHours(totalSeconds),
    days: convertSecondsToDays(totalSeconds),
    weeks: convertSecondsToWeeks(totalSeconds),
    months: convertSecondsToMonths(totalSeconds),
    years: convertSecondsToYears(totalSeconds),
  };
}

export function totalSecondsFromLastEdited(
  input: MinuteInput
): number | null {
  const parse = (raw: string): number | null => {
    const t = raw.trim();
    if (t === '') return null;
    const n = Number(t);
    if (!Number.isFinite(n)) return null;
    return n;
  };

  switch (input.lastEdited) {
    case 'hms': {
      const h = parse(input.hours) ?? 0;
      const m = parse(input.minutesPart) ?? 0;
      const s = parse(input.secondsPart) ?? 0;
      if (
        input.hours.trim() === '' &&
        input.minutesPart.trim() === '' &&
        input.secondsPart.trim() === ''
      ) {
        return null;
      }
      return timeToSeconds({ hours: h, minutes: m, seconds: s });
    }
    case 'minutes': {
      const v = parse(input.minutes);
      return v == null ? null : v * TIME_UNITS.minutes;
    }
    case 'seconds': {
      const v = parse(input.seconds);
      return v == null ? null : v * TIME_UNITS.seconds;
    }
    case 'hours': {
      const v = parse(input.hoursScalar);
      return v == null ? null : v * TIME_UNITS.hours;
    }
    case 'days': {
      const v = parse(input.days);
      return v == null ? null : v * TIME_UNITS.days;
    }
    case 'weeks': {
      const v = parse(input.weeks);
      return v == null ? null : v * TIME_UNITS.weeks;
    }
    case 'months': {
      const v = parse(input.months);
      return v == null ? null : v * TIME_UNITS.months;
    }
    case 'years': {
      const v = parse(input.years);
      return v == null ? null : v * TIME_UNITS.years;
    }
  }
}

/** Fill all convert string fields from total seconds (except leave last-edited as typed). */
export function syncConvertFields(
  input: MinuteInput,
  totalSeconds: number,
  preserve: ConvertField
): MinuteInput {
  const b = buildConvertBreakdown(totalSeconds);
  const next: MinuteInput = { ...input };
  if (preserve !== 'hms') {
    next.hours = String(b.hours);
    next.minutesPart = String(b.minutesPart);
    next.secondsPart = String(b.secondsPart);
  }
  if (preserve !== 'minutes') next.minutes = trimNum(b.minutes, 8);
  if (preserve !== 'seconds') next.seconds = trimNum(b.seconds, 8);
  if (preserve !== 'hours') next.hoursScalar = trimNum(b.hoursScalar, 8);
  if (preserve !== 'days') next.days = trimNum(b.days, 8);
  if (preserve !== 'weeks') next.weeks = trimNum(b.weeks, 8);
  if (preserve !== 'months') next.months = trimNum(b.months, 8);
  if (preserve !== 'years') next.years = trimNum(b.years, 8);
  return next;
}

export function sumEntries(entries: TimeEntry[]): {
  totalSeconds: number;
  labels: string[];
} {
  let total = 0;
  const labels: string[] = [];
  entries.forEach((e, i) => {
    const h = e.hours.trim() === '' ? 0 : Number(e.hours);
    const m = e.minutes.trim() === '' ? 0 : Number(e.minutes);
    const s = e.seconds.trim() === '' ? 0 : Number(e.seconds);
    const hh = Number.isFinite(h) ? h : 0;
    const mm = Number.isFinite(m) ? m : 0;
    const ss = Number.isFinite(s) ? s : 0;
    const rowSec = Math.round(timeToSeconds({ hours: hh, minutes: mm, seconds: ss }));
    total += rowSec;
    labels.push(
      `Time ${i + 1}: ${hh}h ${mm}m ${ss}s`
    );
  });
  return { totalSeconds: total, labels };
}

export function buildConvertResult(totalSeconds: number): MinuteResult {
  const convert = buildConvertBreakdown(totalSeconds);
  return {
    mode: 'convert',
    primaryLabel: `${trimNum(convert.minutes, 6)} minutes`,
    secondaryLines: [
      `Seconds: ${trimNum(convert.seconds)}`,
      `Hours: ${trimNum(convert.hoursScalar)} (avg display)`,
      `HMS: ${convert.hours}h ${convert.minutesPart}m ${convert.secondsPart}s`,
      `Days: ${trimNum(convert.days)}`,
      `Weeks: ${trimNum(convert.weeks)}`,
      `Months (avg): ${trimNum(convert.months)}`,
      `Years (avg): ${trimNum(convert.years)}`,
    ],
    convert,
    add: null,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function buildAddResult(entries: TimeEntry[]): MinuteResult {
  const { totalSeconds, labels } = sumEntries(entries);
  const parts = secondsToTime(totalSeconds);
  const add: AddBreakdown = {
    totalSeconds,
    hours: parts.hours,
    minutes: Math.abs(parts.minutes),
    seconds: Math.abs(parts.seconds),
    totalMinutes: convertSecondsToMinutes(totalSeconds),
    entryLabels: labels,
  };
  return {
    mode: 'add',
    primaryLabel: `${parts.hours}h ${Math.abs(parts.minutes)}m ${Math.abs(parts.seconds)}s`,
    secondaryLines: [
      `Total minutes: ${trimNum(add.totalMinutes, 4)}`,
      `Total seconds: ${totalSeconds.toLocaleString('en-US')}`,
      ...labels,
    ],
    convert: null,
    add,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MinuteResult,
  pageUrl: string
): string {
  return [
    'Minute Calculator — Omega Calculators',
    '',
    `Mode: ${result.mode === 'convert' ? 'Converting time' : 'Adding time'}`,
    result.primaryLabel,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
