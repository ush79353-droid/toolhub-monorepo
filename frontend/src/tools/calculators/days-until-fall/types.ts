/**
 * Days Until Fall — countdown to the next autumnal equinox by hemisphere.
 * Northern → September equinox; Southern → March equinox (Meeus Ch. 27 approx.).
 */

export type Hemisphere = 'northern' | 'southern';

export const MODEL_NOTE =
  'Autumnal equinox times use Jean Meeus Astronomical Algorithms (2nd ed.) Ch. 27 mean polynomials plus periodic terms (Dynamical Time treated as UT for educational countdown). Northern autumn ≈ September equinox; Southern autumn ≈ March equinox. Next occurrence is chosen relative to From. Manual equinox edits are kept until From or Hemisphere changes. Leap years and year boundaries are handled via absolute millisecond arithmetic.';

export const DISCLAIMER =
  'Educational seasonal countdown only—not an ephemeris, calendar authority, or planning advice. Local civil dates can differ from the UT equinox instant by a day near time-zone boundaries.';

export interface DaysUntilFallInput {
  fromDate: string;
  hemisphere: Hemisphere;
  /** datetime-local value for the target equinox (editable). */
  equinoxIsoLocal: string;
  /** When true, equinox is recomputed from From + Hemisphere. */
  equinoxAuto: boolean;
  /** When From is today, advance From with the live clock for seconds. */
  fromFollowsNow: boolean;
}

export interface DaysUntilFallResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  totalMilliseconds: number;
  isZero: boolean;
  isPast: boolean;
  hemisphere: Hemisphere;
  equinoxKind: 'september' | 'march';
  fromDateIso: string;
  fromLabel: string;
  equinoxLabel: string;
  equinoxDateIso: string;
  equinoxYear: number;
  primaryLabel: string;
  statusLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DaysUntilFallFieldErrors = {
  form?: string;
  fromDate?: string;
  equinoxIsoLocal?: string;
  hemisphere?: string;
};

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function localTodayIso(now = new Date()): string {
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

export function toDatetimeLocalValue(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

export function createEmptyInput(now = new Date()): DaysUntilFallInput {
  return {
    fromDate: localTodayIso(now),
    hemisphere: 'northern',
    equinoxIsoLocal: '',
    equinoxAuto: true,
    fromFollowsNow: true,
  };
}

export function createBlankInput(): DaysUntilFallInput {
  return {
    fromDate: '',
    hemisphere: 'northern',
    equinoxIsoLocal: '',
    equinoxAuto: true,
    fromFollowsNow: false,
  };
}
