import {
  CORRELATIONS,
  DISCLAIMER,
  GMT_CORRELATION,
  HAAB_MONTH_NAMES,
  MODEL_NOTE,
  TZOLKIN_DAY_NAMES,
  correlationById,
  type CorrelationId,
  type HaabParts,
  type LongCountParts,
  type MayanCalendarResult,
  type TzolkinParts,
} from './types';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/** Positive modulo for negative remainders. */
function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/**
 * Fliegel–Van Flandern Gregorian → Julian Day Number (integer).
 * Proleptic Gregorian; month 1–12.
 */
export function gregorianToJulianDay(
  year: number,
  month: number,
  day: number
): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

/** Inverse of gregorianToJulianDay (proleptic Gregorian). */
export function julianDayToGregorian(jdn: number): {
  year: number;
  month: number;
  day: number;
} {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);
  return { year, month, day };
}

export function parseIsoDate(iso: string): {
  year: number;
  month: number;
  day: number;
} | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return null;
  }
  if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  // Round-trip through JDN to reject invalid calendar dates (e.g. Feb 30).
  const jdn = gregorianToJulianDay(year, month, day);
  const back = julianDayToGregorian(jdn);
  if (back.year !== year || back.month !== month || back.day !== day) {
    return null;
  }
  return { year, month, day };
}

export function formatGregorianLabel(
  year: number,
  month: number,
  day: number
): string {
  return `${MONTH_NAMES[month - 1]} ${day}, ${year}`;
}

export function longCountFromDays(totalDays: number): LongCountParts {
  let rem = totalDays;
  // Allow negative totals (pre-epoch) via floor division toward −∞ for display.
  const baktun = Math.floor(rem / 144_000);
  rem -= baktun * 144_000;
  const katun = Math.floor(rem / 7_200);
  rem -= katun * 7_200;
  const tun = Math.floor(rem / 360);
  rem -= tun * 360;
  const uinal = Math.floor(rem / 20);
  rem -= uinal * 20;
  const kin = rem;
  return {
    baktun,
    katun,
    tun,
    uinal,
    kin,
    notation: `${baktun}.${katun}.${tun}.${uinal}.${kin}`,
  };
}

export function daysFromLongCount(parts: LongCountParts): number {
  return (
    parts.baktun * 144_000 +
    parts.katun * 7_200 +
    parts.tun * 360 +
    parts.uinal * 20 +
    parts.kin
  );
}

/** Epoch 0.0.0.0.0 = 4 Ajaw 8 Kumk'u under GMT anchoring. */
export function calculateTzolkin(longCountDays: number): TzolkinParts {
  const number = mod(longCountDays + 3, 13) + 1;
  const nameIndex = mod(longCountDays + 19, 20);
  const name = TZOLKIN_DAY_NAMES[nameIndex]!;
  return {
    number,
    nameIndex,
    name,
    label: `${number} ${name}`,
    cycleDay: mod(longCountDays, 260),
  };
}

export function calculateHaab(longCountDays: number): HaabParts {
  const yearDay = mod(longCountDays + 348, 365);
  const monthIndex = Math.floor(yearDay / 20);
  const day = yearDay % 20;
  const month = HAAB_MONTH_NAMES[monthIndex]!;
  return {
    day,
    monthIndex,
    month,
    label: `${day} ${month}`,
    yearDay,
  };
}

export function calculateCalendarRound(longCountDays: number): {
  label: string;
  position: number;
  tzolkin: TzolkinParts;
  haab: HaabParts;
} {
  const tzolkin = calculateTzolkin(longCountDays);
  const haab = calculateHaab(longCountDays);
  return {
    label: `${tzolkin.label} ${haab.label}`,
    position: mod(longCountDays, 18_980),
    tzolkin,
    haab,
  };
}

export function convertToMayanCalendar(
  year: number,
  month: number,
  day: number,
  correlationConstant: number = GMT_CORRELATION,
  correlationId: CorrelationId = 'gmt'
): MayanCalendarResult {
  const jdn = gregorianToJulianDay(year, month, day);
  const longCountDays = jdn - correlationConstant;
  const longCount = longCountFromDays(longCountDays);
  const round = calculateCalendarRound(longCountDays);
  const corr =
    CORRELATIONS.find((c) => c.constant === correlationConstant) ??
    correlationById(correlationId);

  return {
    gregorianIso: `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    gregorianLabel: formatGregorianLabel(year, month, day),
    correlationId: corr.id,
    correlationConstant,
    correlationLabel: corr.label,
    julianDayNumber: jdn,
    longCountDays,
    longCount,
    tzolkin: round.tzolkin,
    haab: round.haab,
    calendarRound: round.label,
    calendarRoundPosition: round.position,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function generateMayanResult(
  iso: string,
  correlationId: CorrelationId
): MayanCalendarResult {
  const parts = parseIsoDate(iso);
  if (!parts) throw new Error('Invalid Gregorian date.');
  const corr = correlationById(correlationId);
  return convertToMayanCalendar(
    parts.year,
    parts.month,
    parts.day,
    corr.constant,
    corr.id
  );
}

export function formatMayanDate(result: MayanCalendarResult): string {
  return `${result.longCount.notation}  ${result.calendarRound}`;
}

export function formatResultSummary(
  result: MayanCalendarResult,
  pageUrl: string
): string {
  return [
    'Mayan Calendar Converter — Omega Calculators',
    `Gregorian: ${result.gregorianLabel}`,
    `JDN: ${result.julianDayNumber}`,
    `Correlation: ${result.correlationLabel} (${result.correlationConstant})`,
    `Long Count: ${result.longCount.notation}`,
    `Tzolk'in: ${result.tzolkin.label}`,
    `Haab': ${result.haab.label}`,
    `Calendar Round: ${result.calendarRound}`,
    `Elapsed Long Count days: ${result.longCountDays}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}

/** Verified fixture helper for guide tables. */
export function exampleConversion(
  iso: string,
  correlationId: CorrelationId = 'gmt'
): MayanCalendarResult {
  return generateMayanResult(iso, correlationId);
}
