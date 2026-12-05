/**
 * Sidereal Time Calculator — GMST / LMST / GAST (educational IAU-style).
 * UTC is used as UT1 approximation (ΔUT1 not applied).
 */

export type SiderealMode =
  | 'local-mean'
  | 'greenwich-mean'
  | 'greenwich-apparent';

export const SIDEREAL_MODE_OPTIONS: readonly {
  value: SiderealMode;
  label: string;
  hint: string;
}[] = [
  {
    value: 'local-mean',
    label: 'Local Mean Sidereal Time (LMST)',
    hint: 'GMST + longitude/15 (east positive).',
  },
  {
    value: 'greenwich-mean',
    label: 'Greenwich Mean Sidereal Time (GMST)',
    hint: 'Mean sidereal time at longitude 0°.',
  },
  {
    value: 'greenwich-apparent',
    label: 'Greenwich Apparent Sidereal Time (GAST)',
    hint: 'GMST + equation of the equinoxes (nutation).',
  },
];

/** Mean sidereal day length (seconds). */
export const MEAN_SIDEREAL_DAY_SECONDS = 86164.0905;

/** Mean solar day length (seconds). */
export const MEAN_SOLAR_DAY_SECONDS = 86400;

export const MODEL_NOTE =
  'GMST uses the IAU polynomial in Julian centuries from J2000.0 (USNO-style). UTC is treated as an approximation to UT1 (ΔUT1 ignored). LMST = GMST + λ/15 with east-positive longitude. GAST adds a Meeus-style equation of the equinoxes (nutation in longitude × cos ε). Results are educational—not a substitute for observatory-grade ephemerides.';

export const DISCLAIMER =
  'Educational astronomy helper only—not for navigation, legal timekeeping, or precision telescope pointing without independent verification.';

export interface SiderealTimeInput {
  date: string;
  time: string;
  /** Hours east of UTC (e.g. +5.5). */
  utcOffset: string;
  longitude: string;
  latitude: string;
  /** Optional right ascension in hours (0–24) for hour-angle helper. */
  rightAscension: string;
  mode: SiderealMode;
  settingsOpen: boolean;
}

export interface SiderealTimeResult {
  julianDate: number;
  julianCenturies: number;
  gmstHours: number;
  gastHours: number;
  localSiderealHours: number;
  primaryHours: number;
  siderealTimeFormatted: string;
  mode: SiderealMode;
  longitudeDegrees: number;
  latitudeDegrees: number | null;
  hourAngleHours: number | null;
  hourAngleFormatted: string | null;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type SiderealTimeFieldErrors = {
  form?: string;
  date?: string;
  time?: string;
  utcOffset?: string;
  longitude?: string;
  latitude?: string;
  rightAscension?: string;
};

export function localTodayIso(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  today: string = localTodayIso()
): SiderealTimeInput {
  return {
    date: today,
    time: '12:00',
    utcOffset: '0',
    longitude: '0',
    latitude: '0',
    rightAscension: '',
    mode: 'local-mean',
    settingsOpen: true,
  };
}

export function createBlankInput(): SiderealTimeInput {
  return {
    date: '',
    time: '',
    utcOffset: '0',
    longitude: '',
    latitude: '',
    rightAscension: '',
    mode: 'local-mean',
    settingsOpen: true,
  };
}
