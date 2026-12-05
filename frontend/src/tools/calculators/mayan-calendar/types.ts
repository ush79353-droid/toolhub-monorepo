/**
 * Mayan Calendar Converter — Gregorian → Long Count / Tzolk'in / Haab' / Calendar Round.
 * Default correlation: GMT 584283.
 */

export const GMT_CORRELATION = 584283;
export const THOMPSON_CORRELATION = 584285;

export const MODEL_NOTE =
  'Conversion uses proleptic Gregorian → Julian Day Number, then subtracts the selected Maya–Gregorian correlation (default GMT 584283). Long Count uses 20/20/18/20 place values; Tzolk’in and Haab’ are modular cycles with no modern leap-day injection.';

export const DISCLAIMER =
  'Educational calendrical conversion only. Correlation constants are scholarly conventions, not absolute historical proof. This tool does not predict apocalypses or supernatural events.';

export const GUIDANCE_NOTE =
  'Pick a Gregorian date (and optional correlation). Results update automatically: Long Count, Tzolk’in, Haab’, and Calendar Round.';

export const TZOLKIN_DAY_NAMES = [
  'Imix',
  "Ik'",
  "Ak'b'al",
  "K'an",
  'Chikchan',
  'Kimi',
  "Manik'",
  'Lamat',
  'Muluk',
  'Ok',
  'Chuwen',
  "Eb'",
  "B'en",
  'Ix',
  'Men',
  "Kib'",
  "Kab'an",
  "Etz'nab'",
  'Kawak',
  'Ajaw',
] as const;

export const HAAB_MONTH_NAMES = [
  'Pop',
  "Wo'",
  'Sip',
  "Sotz'",
  'Sek',
  'Xul',
  "Yaxk'in",
  'Mol',
  "Ch'en",
  'Yax',
  "Sak'",
  'Keh',
  'Mak',
  "K'ank'in",
  'Muwan',
  'Pax',
  "K'ayab",
  "Kumk'u",
  "Wayeb'",
] as const;

export type CorrelationId = 'gmt' | 'thompson';

export interface CorrelationOption {
  id: CorrelationId;
  label: string;
  constant: number;
  note: string;
}

export const CORRELATIONS: readonly CorrelationOption[] = [
  {
    id: 'gmt',
    label: 'GMT (584283)',
    constant: GMT_CORRELATION,
    note: 'Goodman–Martínez–Thompson consensus default.',
  },
  {
    id: 'thompson',
    label: '584285 (+2)',
    constant: THOMPSON_CORRELATION,
    note: 'Alternate constant sometimes cited; shifts results by two days.',
  },
];

export interface MayanCalendarInput {
  gregorianDate: string;
  correlationId: CorrelationId;
}

export interface LongCountParts {
  baktun: number;
  katun: number;
  tun: number;
  uinal: number;
  kin: number;
  notation: string;
}

export interface TzolkinParts {
  number: number;
  nameIndex: number;
  name: string;
  label: string;
  cycleDay: number;
}

export interface HaabParts {
  day: number;
  monthIndex: number;
  month: string;
  label: string;
  yearDay: number;
}

export interface MayanCalendarResult {
  gregorianIso: string;
  gregorianLabel: string;
  correlationId: CorrelationId;
  correlationConstant: number;
  correlationLabel: string;
  julianDayNumber: number;
  longCountDays: number;
  longCount: LongCountParts;
  tzolkin: TzolkinParts;
  haab: HaabParts;
  calendarRound: string;
  calendarRoundPosition: number;
  modelNote: string;
  disclaimer: string;
}

export type MayanFieldErrors = {
  form?: string;
  gregorianDate?: string;
  correlationId?: string;
};

export function correlationById(id: CorrelationId): CorrelationOption {
  return CORRELATIONS.find((c) => c.id === id) ?? CORRELATIONS[0]!;
}

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  today = localTodayIso()
): MayanCalendarInput {
  return { gregorianDate: today, correlationId: 'gmt' };
}

export function createBlankInput(): MayanCalendarInput {
  return { gregorianDate: '', correlationId: 'gmt' };
}
