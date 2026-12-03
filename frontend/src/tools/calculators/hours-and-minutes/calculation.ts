import type {
  ConverterMode,
  HoursAndMinutesResult,
  TimeEntry,
  TimeTotal,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function hoursToMinutes(hours: number): number {
  return Math.round(hours * 60);
}

export function minutesToHours(minutes: number): number {
  return minutes / 60;
}

export function minutesToSeconds(minutes: number): number {
  return Math.round(minutes * 60);
}

export function hoursAndMinutesToDecimal(
  hours: number,
  minutes: number
): number {
  return hours + minutes / 60;
}

export function decimalToHoursAndMinutes(decimalHours: number): TimeTotal {
  const totalMinutes = Math.round(decimalHours * 60);
  return normalizeTimeTotal(totalMinutes);
}

export function timeEntryToMinutes(
  hours: number,
  minutes: number
): number {
  return Math.round(hours) * 60 + Math.round(minutes);
}

export function calculateTotalMinutes(
  entries: readonly { hours: number; minutes: number }[]
): number {
  let total = 0;
  for (const e of entries) {
    total += timeEntryToMinutes(e.hours, e.minutes);
  }
  return total;
}

export function normalizeTimeTotal(totalMinutes: number): TimeTotal {
  const t = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(t / 60);
  const minutes = t % 60;
  return {
    totalMinutes: t,
    hours,
    minutes,
    decimalHours: Math.round((t / 60) * 10000) / 10000,
  };
}

export function calculateHoursAndMinutes(
  entries: readonly { hours: number; minutes: number }[]
): TimeTotal {
  return normalizeTimeTotal(calculateTotalMinutes(entries));
}

export function formatHmLabel(hours: number, minutes: number): string {
  return `${hours} hour${hours === 1 ? '' : 's'} ${minutes} minute${
    minutes === 1 ? '' : 's'
  }`;
}

export function runConverter(
  mode: ConverterMode,
  amount: number,
  hours: number,
  minutes: number
): string {
  switch (mode) {
    case 'hours-to-minutes':
      return `${hoursToMinutes(amount).toLocaleString('en-US')} minutes`;
    case 'minutes-to-hours':
      return `${trimNum(minutesToHours(amount))} hours`;
    case 'hm-to-decimal':
      return `${trimNum(hoursAndMinutesToDecimal(hours, minutes))} decimal hours`;
    case 'decimal-to-hm': {
      const t = decimalToHoursAndMinutes(amount);
      return formatHmLabel(t.hours, t.minutes);
    }
    case 'hours-to-seconds':
      return `${Math.round(amount * 3600).toLocaleString('en-US')} seconds`;
    case 'minutes-to-seconds':
      return `${minutesToSeconds(amount).toLocaleString('en-US')} seconds`;
  }
}

function trimNum(n: number): string {
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(6).replace(/\.?0+$/, '') || '0';
}

export function buildResult(
  numericEntries: { hours: number; minutes: number }[],
  rawEntries: TimeEntry[],
  converterSummary: string | null
): HoursAndMinutesResult {
  const total = calculateHoursAndMinutes(numericEntries);
  return {
    total,
    totalLabel: formatHmLabel(total.hours, total.minutes),
    entryLabels: rawEntries.map((e, i) => {
      const h = e.hours.trim() === '' ? 0 : Number(e.hours);
      const m = e.minutes.trim() === '' ? 0 : Number(e.minutes);
      const hh = Number.isFinite(h) ? h : 0;
      const mm = Number.isFinite(m) ? m : 0;
      return `Time ${i + 1}: ${formatHmLabel(Math.max(0, Math.round(hh)), Math.max(0, Math.round(mm)))}`;
    }),
    converterSummary,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: HoursAndMinutesResult,
  pageUrl: string
): string {
  return [
    'Hours and Minutes Calculator — Omega Calculators',
    '',
    `Rows: ${result.entryLabels.length}`,
    ...result.entryLabels,
    '',
    `Total: ${result.totalLabel}`,
    `Decimal hours: ${result.total.decimalHours}`,
    `Total minutes: ${result.total.totalMinutes}`,
    result.converterSummary ? `Converter: ${result.converterSummary}` : '',
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
