/**
 * Pure Days Until Fall engine — Meeus Ch. 27 equinox + clock countdown.
 */

import type { DaysUntilFallResult, Hemisphere } from './types';
import { DISCLAIMER, MODEL_NOTE, pad2 } from './types';

const UNIX_EPOCH_JD = 2440587.5;

/** Meeus Ch. 27 periodic-term amplitudes / phases / frequencies. */
const EQ_A = [
  485, 203, 199, 182, 156, 136, 77, 74, 70, 58, 52, 50, 45, 44, 29, 18, 17, 16,
  14, 12, 12, 12, 9, 8,
] as const;
const EQ_B = [
  324.96, 337.23, 342.08, 27.85, 73.14, 171.52, 222.54, 296.72, 243.58, 119.81,
  297.17, 21.02, 247.54, 325.15, 60.93, 155.12, 288.79, 198.04, 199.76, 95.39,
  287.11, 320.81, 227.73, 15.45,
] as const;
const EQ_C = [
  1934.136, 32964.467, 20.186, 445267.112, 45036.886, 22518.443, 65928.934,
  3034.906, 9037.513, 33718.147, 150.678, 2281.226, 29929.562, 31555.956,
  4443.417, 67555.328, 4562.452, 62894.029, 31436.921, 14577.848, 31931.756,
  34777.259, 1222.114, 16859.074,
] as const;

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/** Apply Meeus table 27.C periodic correction to mean JDE0. */
export function applyEquinoxPeriodicTerms(jde0: number): number {
  const T = (jde0 - 2451545) / 36525;
  const W = degToRad(35999.373 * T - 2.47);
  const deltaLambda =
    1 + 0.0334 * Math.cos(W) + 0.0007 * Math.cos(2 * W);
  let S = 0;
  for (let i = 0; i < EQ_A.length; i++) {
    S += EQ_A[i]! * Math.cos(degToRad(EQ_B[i]! + EQ_C[i]! * T));
  }
  return jde0 + (0.00001 * S) / deltaLambda;
}

/** March equinox JDE (Dynamical Time) for year ≥ 1000. */
export function marchEquinoxJde(year: number): number {
  const Y = (year - 2000) / 1000;
  const jde0 =
    2451623.80984 +
    365242.37404 * Y +
    0.05169 * Y * Y -
    0.00411 * Y * Y * Y -
    0.00057 * Y * Y * Y * Y;
  return applyEquinoxPeriodicTerms(jde0);
}

/** September equinox JDE (Dynamical Time) for year ≥ 1000. */
export function septemberEquinoxJde(year: number): number {
  const Y = (year - 2000) / 1000;
  const jde0 =
    2451810.21715 +
    365242.01767 * Y -
    0.11575 * Y * Y +
    0.00337 * Y * Y * Y +
    0.00078 * Y * Y * Y * Y;
  return applyEquinoxPeriodicTerms(jde0);
}

/** Treat JDE ≈ UT for educational countdown (ΔT ignored). */
export function julianDayToUnixMs(jd: number): number {
  return (jd - UNIX_EPOCH_JD) * 86_400_000;
}

export function equinoxMsForYear(
  year: number,
  hemisphere: Hemisphere
): number {
  const jde =
    hemisphere === 'northern'
      ? septemberEquinoxJde(year)
      : marchEquinoxJde(year);
  return julianDayToUnixMs(jde);
}

export function equinoxKind(
  hemisphere: Hemisphere
): 'september' | 'march' {
  return hemisphere === 'northern' ? 'september' : 'march';
}

/**
 * Next autumnal equinox strictly after `fromMs` when equal-or-past;
 * if fromMs is before this year's equinox, return this year's.
 */
export function nextAutumnalEquinoxMs(
  fromMs: number,
  hemisphere: Hemisphere
): number {
  const year = new Date(fromMs).getFullYear();
  // Scan a few years (UT vs local near boundaries / post-equinox From).
  for (let i = 0; i < 4; i++) {
    const candidate = equinoxMsForYear(year + i, hemisphere);
    if (candidate > fromMs) return candidate;
  }
  return equinoxMsForYear(year + 4, hemisphere);
}

export function isValidDate(iso: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(y, mo - 1, d);
  return (
    dt.getFullYear() === y &&
    dt.getMonth() === mo - 1 &&
    dt.getDate() === d
  );
}

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

/** Parse datetime-local as local wall time → epoch ms. */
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

export function formatLongDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return iso;
  const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(dt);
}

export function toDatetimeLocalValue(ms: number): string {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

export function toDateOnlyIso(ms: number): string {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

/** Local midnight of YYYY-MM-DD. */
export function localMidnightMs(iso: string): number | null {
  const normalized = normalizeDate(iso);
  if (!normalized) return null;
  const [y, m, d] = normalized.split('-').map(Number);
  return new Date(y!, m! - 1, d!, 0, 0, 0, 0).getTime();
}

export function getClockComponents(totalMilliseconds: number): {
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

export function resolveFromMs(
  fromDateIso: string,
  nowMs: number,
  fromFollowsNow: boolean
): number | null {
  const midnight = localMidnightMs(fromDateIso);
  if (midnight == null) return null;
  const todayIso = toDateOnlyIso(nowMs);
  if (fromFollowsNow && fromDateIso === todayIso) {
    return nowMs;
  }
  return midnight;
}

export function calculateDaysUntilFall(
  fromMs: number,
  equinoxMs: number,
  hemisphere: Hemisphere,
  fromDateIso: string
): DaysUntilFallResult {
  const diff = equinoxMs - fromMs;
  const isPast = diff < 0;
  const isZero = diff === 0;
  const totalMilliseconds = isPast ? 0 : diff;
  const clock = getClockComponents(totalMilliseconds);
  const totalSeconds = Math.floor(totalMilliseconds / 1000);
  const kind = equinoxKind(hemisphere);
  const equinoxYear = new Date(equinoxMs).getFullYear();
  const hemisphereLabel =
    hemisphere === 'northern' ? 'Northern' : 'Southern';

  let primaryLabel: string;
  let statusLabel: string;
  if (isPast) {
    primaryLabel = 'This fall start has already passed.';
    statusLabel =
      'Pick a later From date, or let the calculator advance to the next autumnal equinox.';
  } else if (isZero) {
    primaryLabel = 'Fall starts now!';
    statusLabel = `Autumnal equinox (${hemisphereLabel} Hemisphere) is this instant.`;
  } else {
    const dayWord = clock.days === 1 ? 'day' : 'days';
    primaryLabel = `${clock.days.toLocaleString('en-US')} ${dayWord} until fall`;
    statusLabel = `Countdown to the ${hemisphereLabel} Hemisphere autumnal equinox (${kind === 'september' ? 'September' : 'March'}).`;
  }

  return {
    days: clock.days,
    hours: clock.hours,
    minutes: clock.minutes,
    seconds: clock.seconds,
    totalSeconds,
    totalMilliseconds,
    isZero,
    isPast,
    hemisphere,
    equinoxKind: kind,
    fromDateIso,
    fromLabel: formatLocalDateTimeLabel(fromMs),
    equinoxLabel: formatLocalDateTimeLabel(equinoxMs),
    equinoxDateIso: toDateOnlyIso(equinoxMs),
    equinoxYear,
    primaryLabel,
    statusLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DaysUntilFallResult,
  pageUrl: string
): string {
  return [
    'Days Until Fall Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `Hemisphere: ${result.hemisphere === 'northern' ? 'Northern' : 'Southern'}`,
    `Autumnal equinox: ${result.equinoxLabel}`,
    '',
    result.primaryLabel,
    result.statusLabel,
    `Days: ${result.days}`,
    `Hours: ${result.hours}`,
    `Minutes: ${result.minutes}`,
    `Seconds: ${result.seconds}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
