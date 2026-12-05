/**
 * Lunar Age — Chinese traditional (虚岁 / simplified) and Hijri (Umm al-Qura).
 * Chinese & Hijri engines stay separate. Educational only.
 */

export type LunarCalendarType = 'chinese' | 'hijri';
export type ChineseInputMode = 'current-age' | 'birth-date';

export const CALENDAR_OPTIONS: readonly {
  value: LunarCalendarType;
  label: string;
}[] = [
  { value: 'chinese', label: 'Chinese calendar' },
  { value: 'hijri', label: 'Hijri calendar' },
];

export const CHINESE_MODE_OPTIONS: readonly {
  value: ChineseInputMode;
  label: string;
}[] = [
  { value: 'current-age', label: 'Your current age' },
  { value: 'birth-date', label: 'Your date of birth' },
];

export const MAX_AGE = 150;
export const MIN_SUPPORTED_YEAR = 1900;
export const MAX_SUPPORTED_YEAR = 2100;

export const MODEL_NOTE =
  'Chinese traditional age (虚岁-style) counts 1 at birth and increases at Chinese New Year. The simplified current-age mode uses +1 if New Year has occurred this Gregorian year, else +2. Birth-date mode uses ICU Chinese calendar relatedYear boundaries. Hijri age uses completed years on the Umm al-Qura calendar (Intl)—not local moon-sighting.';

export const DISCLAIMER =
  'Educational calendar ages only—not legal, religious, or civil-status advice. Hijri dates follow Umm al-Qura; Chinese dates follow ICU Chinese calendar data.';

export interface LunarAgeInput {
  calendarOpen: boolean;
  calendarType: LunarCalendarType;
  chineseMode: ChineseInputMode;
  chineseNewYearOccurred: boolean;
  currentAge: string;
  birthDate: string;
  currentDate: string;
}

export interface LunarAgeResult {
  calendarType: LunarCalendarType;
  age: number;
  calculationMethod: string;
  primaryLabel: string;
  secondaryLines: string[];
  birthCalendarDate: string | null;
  currentCalendarDate: string | null;
  explanation: string;
  modelNote: string;
  disclaimer: string;
}

export type LunarAgeFieldErrors = {
  form?: string;
  currentAge?: string;
  birthDate?: string;
  currentDate?: string;
};

export function localTodayIso(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  today: string = localTodayIso(),
  cnyOccurred = true
): LunarAgeInput {
  return {
    calendarOpen: true,
    calendarType: 'chinese',
    chineseMode: 'current-age',
    chineseNewYearOccurred: cnyOccurred,
    currentAge: '',
    birthDate: '',
    currentDate: today,
  };
}

export function createBlankInput(
  today: string = localTodayIso(),
  cnyOccurred = true
): LunarAgeInput {
  return createEmptyInput(today, cnyOccurred);
}
