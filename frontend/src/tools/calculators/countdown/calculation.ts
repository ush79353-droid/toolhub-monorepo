import type { CountdownResult } from './types';
import { DISCLAIMER, MODEL_NOTE, pad2 } from './types';

/** Parse datetime-local as local wall time → epoch ms. Never treat as UTC. */
export function parseLocalDateTime(raw: string): number | null {
  const s = raw.trim();
  if (!s) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(s);
  if (!m) {
    const fallback = Date.parse(s);
    return Number.isFinite(fallback) ? fallback : null;
  }
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const hour = Number(m[4]);
  const minute = Number(m[5]);
  const second = m[6] ? Number(m[6]) : 0;
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (hour > 23 || minute > 59 || second > 59) return null;
  const dt = new Date(year, month - 1, day, hour, minute, second);
  if (
    dt.getFullYear() !== year ||
    dt.getMonth() !== month - 1 ||
    dt.getDate() !== day
  ) {
    return null;
  }
  const ms = dt.getTime();
  return Number.isFinite(ms) ? ms : null;
}

export function formatLocalDateTimeLabel(ms: number): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date(ms));
}

export function getCountdownComponents(totalMilliseconds: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const safe = Math.max(0, totalMilliseconds);
  const totalSeconds = Math.floor(safe / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function calculateCountdown(
  fromMs: number,
  toMs: number
): CountdownResult {
  const diff = toMs - fromMs;
  const totalMilliseconds = Math.max(0, diff);
  const parts = getCountdownComponents(totalMilliseconds);
  const totalSeconds = totalMilliseconds / 1000;
  const totalMinutes = totalMilliseconds / 60000;
  const totalHours = totalMilliseconds / 3600000;
  const totalDays = totalMilliseconds / 86400000;
  const isZero = totalMilliseconds === 0;

  const formattedCountdown = isZero
    ? '0 days, 00:00:00'
    : `${parts.days} day${parts.days === 1 ? '' : 's'}, ${pad2(parts.hours)}:${pad2(parts.minutes)}:${pad2(parts.seconds)}`;

  return {
    totalMilliseconds,
    totalSeconds,
    totalMinutes,
    totalHours,
    totalDays,
    ...parts,
    isZero,
    isValid: true,
    formattedCountdown,
    fromLabel: formatLocalDateTimeLabel(fromMs),
    toLabel: formatLocalDateTimeLabel(toMs),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatCountdown(result: CountdownResult): string {
  return [
    `${result.days} Days`,
    `${result.hours} Hours`,
    `${result.minutes} Minutes`,
    `${result.seconds} Seconds`,
  ].join('\n');
}

export function formatResultSummary(
  result: CountdownResult,
  pageUrl: string
): string {
  return [
    'Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    '',
    formatCountdown(result),
    '',
    `Total days: ${result.totalDays}`,
    `Total hours: ${result.totalHours}`,
    `Total minutes: ${result.totalMinutes}`,
    `Total seconds: ${result.totalSeconds}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
