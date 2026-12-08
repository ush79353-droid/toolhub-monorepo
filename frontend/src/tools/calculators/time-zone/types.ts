export type HourCycle = 'h12' | 'h23';
export type Disambiguation = 'earlier' | 'later';
export type ConvertStatus = 'unique' | 'ambiguous' | 'nonexistent' | 'invalid';

export interface TimeZoneInput {
  date: string;
  time: string;
  hourCycle: HourCycle;
  fromZone: string;
  toZone: string;
  disambiguation: Disambiguation;
  fromSearch: string;
  toSearch: string;
}

export interface TimeZoneResult {
  status: ConvertStatus;
  fromZone: string;
  toZone: string;
  fromLabel: string;
  toLabel: string;
  sourceDate: string;
  sourceTime: string;
  sourceTime12: string;
  sourceOffset: string;
  sourceDst: boolean;
  convertedDate: string;
  convertedTime: string;
  convertedTime12: string;
  convertedOffset: string;
  convertedDst: boolean;
  convertedLongDate: string;
  dayDelta: number;
  dayDeltaLabel: string;
  offsetDiffMinutes: number;
  offsetDiffLabel: string;
  ambiguousNote: string | null;
  primaryLabel: string;
  primaryValue: string;
  breakdown: string;
  summaryText: string;
}

export interface TimeZoneFieldErrors {
  form?: string;
  date?: string;
  time?: string;
  fromZone?: string;
  toZone?: string;
  ambiguous?: string;
  nonexistent?: string;
}

export const DEFAULT_ZONE = 'Etc/GMT+12';

export const MODEL_NOTE =
  'Conversions use IANA time-zone identifiers via Intl (DST and historical rules for the selected date). Ambiguous fall-back times need Earlier/Later; spring-forward gaps are nonexistent.';

export const DISCLAIMER =
  'Educational converter. Time-zone rules can change by jurisdiction; verify critical scheduling against official sources.';

export const GUIDANCE_NOTE =
  'Pick a date and time in the source zone, choose destination, and convert. Offsets and DST follow the selected instant—not a fixed year-round offset.';

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function localTimeNow(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

export function createDefaultInput(): TimeZoneInput {
  return {
    date: localTodayIso(),
    time: localTimeNow(),
    hourCycle: 'h12',
    fromZone: DEFAULT_ZONE,
    toZone: DEFAULT_ZONE,
    disambiguation: 'earlier',
    fromSearch: '',
    toSearch: '',
  };
}

export function createBlankInput(): TimeZoneInput {
  return {
    date: '',
    time: '',
    hourCycle: 'h12',
    fromZone: DEFAULT_ZONE,
    toZone: DEFAULT_ZONE,
    disambiguation: 'earlier',
    fromSearch: '',
    toSearch: '',
  };
}
