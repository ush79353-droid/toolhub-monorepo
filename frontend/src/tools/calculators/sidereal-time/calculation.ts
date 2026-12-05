import type {
  SiderealMode,
  SiderealTimeInput,
  SiderealTimeResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^(\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?$/;

export function normalizeAngleDegrees(deg: number): number {
  let d = deg % 360;
  if (d < 0) d += 360;
  return d;
}

export function normalizeSiderealHours(hours: number): number {
  let h = hours % 24;
  if (h < 0) h += 24;
  return h;
}

export function formatSiderealTime(hours: number, fracDigits = 1): string {
  const hNorm = normalizeSiderealHours(hours);
  const h = Math.floor(hNorm);
  const minFloat = (hNorm - h) * 60;
  let m = Math.floor(minFloat);
  let s = (minFloat - m) * 60;
  // round seconds
  const factor = 10 ** fracDigits;
  s = Math.round(s * factor) / factor;
  if (s >= 60) {
    s = 0;
    m += 1;
  }
  if (m >= 60) {
    m = 0;
  }
  // hours wrap handled by normalize if needed after carry — rare
  const hh = String(h).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  const ss = s.toFixed(fracDigits).padStart(2 + (fracDigits > 0 ? 1 + fracDigits : 0), '0');
  return `${hh}:${mm}:${ss}`;
}

/** Gregorian civil date + UTC time → Julian Date (Meeus). */
export function calculateJulianDate(
  year: number,
  month: number,
  day: number,
  hourUtc: number
): number {
  let y = year;
  let mo = month;
  if (mo <= 2) {
    y -= 1;
    mo += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  const dayFrac = day + hourUtc / 24;
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (mo + 1)) +
    dayFrac +
    B -
    1524.5
  );
}

export function calculateJulianCenturies(julianDate: number): number {
  return (julianDate - 2451545.0) / 36525;
}

/**
 * Greenwich Mean Sidereal Time in hours (IAU / USNO polynomial).
 * Assumes JD is in UT1; callers pass UTC as UT1 approximation.
 */
export function calculateGMST(julianDate: number): number {
  const T = calculateJulianCenturies(julianDate);
  const gmstDeg =
    280.46061837 +
    360.98564736629 * (julianDate - 2451545.0) +
    0.000387933 * T * T -
    (T * T * T) / 38710000;
  return normalizeSiderealHours(normalizeAngleDegrees(gmstDeg) / 15);
}

export function calculateLocalSiderealTime(
  gmstHours: number,
  longitudeDegrees: number
): number {
  return normalizeSiderealHours(gmstHours + longitudeDegrees / 15);
}

/** Mean obliquity of the ecliptic (degrees), Meeus. */
export function meanObliquityDegrees(T: number): number {
  const seconds =
    21.448 -
    T * (46.815 + T * (0.00059 - T * 0.001813));
  return 23 + (26 + seconds / 60) / 60;
}

/**
 * Nutation in longitude Δψ (degrees) — abbreviated Meeus (leading terms).
 * Sufficient for educational GAST, not full IAU 2000B.
 */
export function nutationInLongitudeDegrees(T: number): number {
  const deg2rad = Math.PI / 180;
  const L = (280.4665 + 36000.7698 * T) * deg2rad;
  const Lp = (218.3165 + 481267.8813 * T) * deg2rad;
  const omega = (125.04452 - 1934.136261 * T) * deg2rad;
  // Δψ in arcseconds (approx)
  const dPsiArcsec =
    -17.2 * Math.sin(omega) -
    1.32 * Math.sin(2 * L) -
    0.23 * Math.sin(2 * Lp) +
    0.21 * Math.sin(2 * omega);
  return dPsiArcsec / 3600;
}

/** Equation of the equinoxes in hours ≈ (Δψ cos ε) / 15. */
export function equationOfEquinoxesHours(julianDate: number): number {
  const T = calculateJulianCenturies(julianDate);
  const eps = meanObliquityDegrees(T) * (Math.PI / 180);
  const dPsi = nutationInLongitudeDegrees(T);
  const eqEqDeg = dPsi * Math.cos(eps);
  return eqEqDeg / 15;
}

export function calculateGAST(julianDate: number): number {
  const gmst = calculateGMST(julianDate);
  return normalizeSiderealHours(gmst + equationOfEquinoxesHours(julianDate));
}

export function hourAngleHours(
  lstHours: number,
  raHours: number
): number {
  return normalizeSiderealHours(lstHours - raHours);
}

export function parseUtcParts(
  date: string,
  time: string,
  utcOffsetHours: number
): { year: number; month: number; day: number; hourUtc: number } | null {
  const dm = ISO_DATE.exec(date.trim());
  const tm = TIME_RE.exec(time.trim());
  if (!dm || !tm) return null;
  const year = Number(dm[1]);
  const month = Number(dm[2]);
  const day = Number(dm[3]);
  const hh = Number(tm[1]);
  const mm = Number(tm[2]);
  const ss = tm[3] != null ? Number(tm[3]) : 0;
  const frac = tm[4] != null ? Number(`0.${tm[4]}`) : 0;
  if (
    !Number.isInteger(year) ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31 ||
    hh < 0 ||
    hh > 23 ||
    mm < 0 ||
    mm > 59 ||
    ss < 0 ||
    ss > 59
  ) {
    return null;
  }
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  const localHours = hh + mm / 60 + (ss + frac) / 3600;
  const hourUtc = localHours - utcOffsetHours;
  // Allow hourUtc outside 0–24; JD formula accepts fractional day with day+hour/24
  // Adjust calendar day if needed for display consistency — JD uses continuous dayFrac
  let y = year;
  let mo = month;
  let d = day;
  let h = hourUtc;
  while (h < 0) {
    h += 24;
    // step back one civil day
    const prev = new Date(Date.UTC(y, mo - 1, d - 1));
    y = prev.getUTCFullYear();
    mo = prev.getUTCMonth() + 1;
    d = prev.getUTCDate();
  }
  while (h >= 24) {
    h -= 24;
    const next = new Date(Date.UTC(y, mo - 1, d + 1));
    y = next.getUTCFullYear();
    mo = next.getUTCMonth() + 1;
    d = next.getUTCDate();
  }
  return { year: y, month: mo, day: d, hourUtc: h };
}

export function calculateSiderealTime(
  input: {
    date: string;
    time: string;
    utcOffset: number;
    longitude: number;
    latitude: number | null;
    rightAscension: number | null;
    mode: SiderealMode;
  }
): SiderealTimeResult {
  const parts = parseUtcParts(input.date, input.time, input.utcOffset);
  if (!parts) throw new Error('Invalid date/time');

  const julianDate = calculateJulianDate(
    parts.year,
    parts.month,
    parts.day,
    parts.hourUtc
  );
  const julianCenturies = calculateJulianCenturies(julianDate);
  const gmstHours = calculateGMST(julianDate);
  const gastHours = calculateGAST(julianDate);
  const localSiderealHours = calculateLocalSiderealTime(
    gmstHours,
    input.longitude
  );

  let primaryHours: number;
  let primaryName: string;
  switch (input.mode) {
    case 'greenwich-mean':
      primaryHours = gmstHours;
      primaryName = 'Greenwich Mean Sidereal Time';
      break;
    case 'greenwich-apparent':
      primaryHours = gastHours;
      primaryName = 'Greenwich Apparent Sidereal Time';
      break;
    default:
      primaryHours = localSiderealHours;
      primaryName = 'Local Mean Sidereal Time';
  }

  const siderealTimeFormatted = formatSiderealTime(primaryHours);

  let hourAngleHoursVal: number | null = null;
  let hourAngleFormatted: string | null = null;
  if (input.rightAscension != null) {
    hourAngleHoursVal = hourAngleHours(
      localSiderealHours,
      input.rightAscension
    );
    hourAngleFormatted = formatSiderealTime(hourAngleHoursVal);
  }

  const secondaryLines = [
    `Mode: ${primaryName}`,
    `Julian Date (UTC≈UT1): ${julianDate.toFixed(6)}`,
    `Julian centuries T: ${julianCenturies.toExponential(6)}`,
    `GMST: ${formatSiderealTime(gmstHours)}`,
    `GAST: ${formatSiderealTime(gastHours)}`,
    `LMST (λ=${input.longitude}°): ${formatSiderealTime(localSiderealHours)}`,
  ];
  if (input.latitude != null) {
    secondaryLines.push(`Latitude (display): ${input.latitude}°`);
  }
  if (hourAngleFormatted != null) {
    secondaryLines.push(
      `Hour angle HA = LMST − RA: ${hourAngleFormatted}`
    );
  }

  return {
    julianDate,
    julianCenturies,
    gmstHours,
    gastHours,
    localSiderealHours,
    primaryHours,
    siderealTimeFormatted,
    mode: input.mode,
    longitudeDegrees: input.longitude,
    latitudeDegrees: input.latitude,
    hourAngleHours: hourAngleHoursVal,
    hourAngleFormatted,
    primaryLabel: siderealTimeFormatted,
    secondaryLines,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function evaluateSiderealFromStrings(
  input: SiderealTimeInput
): SiderealTimeResult {
  const utcOffset = Number(input.utcOffset.trim());
  const longitude = Number(input.longitude.trim());
  const latRaw = input.latitude.trim();
  const latitude =
    latRaw === '' ? null : Number(latRaw);
  const raRaw = input.rightAscension.trim();
  const rightAscension =
    raRaw === '' ? null : Number(raRaw);

  return calculateSiderealTime({
    date: input.date.trim(),
    time: input.time.trim(),
    utcOffset,
    longitude,
    latitude:
      latitude != null && Number.isFinite(latitude) ? latitude : null,
    rightAscension:
      rightAscension != null && Number.isFinite(rightAscension)
        ? rightAscension
        : null,
    mode: input.mode,
  });
}

export function formatResultSummary(
  result: SiderealTimeResult,
  pageUrl: string
): string {
  return [
    'Sidereal Time Calculator — Omega Calculators',
    '',
    `Primary (${result.mode}): ${result.siderealTimeFormatted}`,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

/** Educational solar↔sidereal day ratio (not date-dependent). */
export function solarToSiderealDurationSeconds(solarSeconds: number): number {
  return (solarSeconds * 86164.0905) / 86400;
}

export function siderealToSolarDurationSeconds(siderealSeconds: number): number {
  return (siderealSeconds * 86400) / 86164.0905;
}
