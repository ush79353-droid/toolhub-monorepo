import type {
  AddTimeResult,
  BreakdownStep,
  NormalizedTimeParts,
  ResultFormat,
  TimeEntryDraft,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const SEC_PER_HOUR = 3600;
const SEC_PER_MIN = 60;

export function convertTimeToSeconds(
  hours: number,
  minutes: number,
  seconds: number
): number {
  if (![hours, minutes, seconds].every((n) => Number.isFinite(n))) {
    throw new Error('Non-finite time component');
  }
  if (hours < 0 || minutes < 0 || seconds < 0) {
    throw new Error('Negative time component');
  }
  return Math.round(hours * SEC_PER_HOUR + minutes * SEC_PER_MIN + seconds);
}

export function convertSecondsToTime(totalSeconds: number): NormalizedTimeParts {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    throw new Error('Invalid total seconds');
  }
  const t = Math.round(totalSeconds);
  const hours = Math.floor(t / SEC_PER_HOUR);
  const minutes = Math.floor((t % SEC_PER_HOUR) / SEC_PER_MIN);
  const seconds = t % SEC_PER_MIN;
  return { hours, minutes, seconds };
}

export function normalizeTimeEntry(
  hours: number,
  minutes: number,
  seconds: number
): NormalizedTimeParts {
  return convertSecondsToTime(convertTimeToSeconds(hours, minutes, seconds));
}

export function addTimeEntries(
  entries: readonly { hours: number; minutes: number; seconds: number }[]
): number {
  let total = 0;
  for (const e of entries) {
    total += convertTimeToSeconds(e.hours, e.minutes, e.seconds);
  }
  return total;
}

export function calculateTotalHours(totalSeconds: number): number {
  return totalSeconds / SEC_PER_HOUR;
}

export function calculateTotalMinutes(totalSeconds: number): number {
  return totalSeconds / SEC_PER_MIN;
}

export function calculateTotalSeconds(totalSeconds: number): number {
  return totalSeconds;
}

export function formatDurationParts(parts: NormalizedTimeParts): string {
  const bits: string[] = [];
  bits.push(`${parts.hours} hour${parts.hours === 1 ? '' : 's'}`);
  bits.push(`${parts.minutes} minute${parts.minutes === 1 ? '' : 's'}`);
  bits.push(`${parts.seconds} second${parts.seconds === 1 ? '' : 's'}`);
  return bits.join(', ');
}

export function formatDurationCompact(parts: NormalizedTimeParts): string {
  return `${parts.hours}h ${parts.minutes}m ${parts.seconds}s`;
}

export function formatDecimalHours(totalSeconds: number, digits = 4): string {
  const v = calculateTotalHours(totalSeconds);
  return trimFixed(v, digits);
}

export function formatDecimalMinutes(totalSeconds: number, digits = 4): string {
  const v = calculateTotalMinutes(totalSeconds);
  return trimFixed(v, digits);
}

function trimFixed(n: number, digits: number): string {
  const s = n.toFixed(digits);
  return s.replace(/\.?0+$/, '') || '0';
}

export function formatPrimaryResult(
  totalSeconds: number,
  format: ResultFormat
): string {
  const parts = convertSecondsToTime(totalSeconds);
  switch (format) {
    case 'hours':
      return `${formatDecimalHours(totalSeconds)} hours`;
    case 'minutes':
      return `${formatDecimalMinutes(totalSeconds)} minutes`;
    case 'seconds':
      return `${totalSeconds.toLocaleString('en-US')} seconds`;
    case 'hours-minutes-seconds':
    default:
      return formatDurationParts(parts);
  }
}

export function formatEntryLabel(
  hours: number,
  minutes: number,
  seconds: number
): string {
  return formatDurationCompact(normalizeTimeEntry(hours, minutes, seconds));
}

export function generateCalculationBreakdown(
  entries: readonly { hours: number; minutes: number; seconds: number }[],
  totalSeconds: number
): BreakdownStep[] {
  const steps: BreakdownStep[] = [];
  entries.forEach((e, i) => {
    const label = formatEntryLabel(e.hours, e.minutes, e.seconds);
    const sec = convertTimeToSeconds(e.hours, e.minutes, e.seconds);
    steps.push({
      title: `Time ${i + 1}`,
      detail: `${label} = ${sec.toLocaleString('en-US')} seconds`,
    });
  });

  if (entries.length === 2) {
    const [a, b] = entries;
    const rawH = a.hours + b.hours;
    const rawM = a.minutes + b.minutes;
    const rawS = a.seconds + b.seconds;
    steps.push({
      title: 'Add components',
      detail: `Hours ${a.hours} + ${b.hours} = ${rawH}; minutes ${a.minutes} + ${b.minutes} = ${rawM}; seconds ${a.seconds} + ${b.seconds} = ${rawS}`,
    });
  } else {
    const sumH = entries.reduce((s, e) => s + e.hours, 0);
    const sumM = entries.reduce((s, e) => s + e.minutes, 0);
    const sumS = entries.reduce((s, e) => s + e.seconds, 0);
    steps.push({
      title: 'Sum components',
      detail: `Hours Σ = ${sumH}; minutes Σ = ${sumM}; seconds Σ = ${sumS}`,
    });
  }

  steps.push({
    title: 'Total seconds',
    detail: `Σ = ${totalSeconds.toLocaleString('en-US')} seconds (integer)`,
  });

  const final = convertSecondsToTime(totalSeconds);
  steps.push({
    title: 'Normalize',
    detail: `${totalSeconds.toLocaleString('en-US')} s → ${formatDurationParts(final)} (no 24-hour wrap)`,
  });

  return steps;
}

const UNIT_TO_SECONDS: Record<'hours' | 'minutes' | 'seconds', number> = {
  hours: SEC_PER_HOUR,
  minutes: SEC_PER_MIN,
  seconds: 1,
};

export function convertBetweenUnits(
  amount: number,
  from: 'hours' | 'minutes' | 'seconds',
  to: 'hours' | 'minutes' | 'seconds'
): number {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error('Invalid conversion amount');
  }
  const seconds = amount * UNIT_TO_SECONDS[from];
  return seconds / UNIT_TO_SECONDS[to];
}

export function formatConversion(
  amount: number,
  from: 'hours' | 'minutes' | 'seconds',
  to: 'hours' | 'minutes' | 'seconds'
): string {
  const value = convertBetweenUnits(amount, from, to);
  return `${trimFixed(amount, 6)} ${from} = ${trimFixed(value, 6)} ${to}`;
}

export function calculateTimeAddition(
  entries: readonly { hours: number; minutes: number; seconds: number }[],
  resultFormat: ResultFormat,
  convertSummary: string | null
): AddTimeResult {
  const totalSeconds = addTimeEntries(entries);
  const parts = convertSecondsToTime(totalSeconds);
  return {
    totalSeconds,
    hours: parts.hours,
    minutes: parts.minutes,
    seconds: parts.seconds,
    decimalHours: calculateTotalHours(totalSeconds),
    decimalMinutes: calculateTotalMinutes(totalSeconds),
    formattedPrimary: formatPrimaryResult(totalSeconds, resultFormat),
    formattedHms: formatDurationParts(parts),
    breakdown: generateCalculationBreakdown(entries, totalSeconds),
    entryLabels: entries.map((e) =>
      formatEntryLabel(e.hours, e.minutes, e.seconds)
    ),
    resultFormat,
    convertSummary,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AddTimeResult,
  pageUrl: string
): string {
  const lines = [
    'Add Time Calculator — Omega Calculators',
    '',
    ...result.entryLabels.map((label, i) => `Time ${i + 1}: ${label}`),
    '',
    `Total: ${result.formattedHms}`,
    `Primary display: ${result.formattedPrimary}`,
    `Total hours: ${formatDecimalHours(result.totalSeconds)}`,
    `Total minutes: ${formatDecimalMinutes(result.totalSeconds)}`,
    `Total seconds: ${result.totalSeconds.toLocaleString('en-US')}`,
  ];
  if (result.convertSummary) {
    lines.push('', `Converter: ${result.convertSummary}`);
  }
  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}

/** Test helper: parse draft strings into numeric rows (throws on invalid). */
export function parseDraftEntries(
  drafts: readonly TimeEntryDraft[]
): { hours: number; minutes: number; seconds: number }[] {
  return drafts.map((d) => ({
    hours: parseNonNeg(d.hours, 'hours'),
    minutes: parseNonNeg(d.minutes, 'minutes'),
    seconds: parseNonNeg(d.seconds, 'seconds'),
  }));
}

function parseNonNeg(raw: string, label: string): number {
  const t = raw.trim();
  if (t === '') return 0;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`Invalid ${label}`);
  }
  return n;
}
