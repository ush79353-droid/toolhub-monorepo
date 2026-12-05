import {
  convertGregorianToChineseLunarDate,
  convertGregorianToHijriDate,
  parseIsoDate,
} from './calendars';
import type { LunarAgeResult, LunarCalendarType } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function calculateChineseAgeFromCurrentAge(
  currentAge: number,
  chineseNewYearOccurred: boolean
): number {
  return chineseNewYearOccurred ? currentAge + 1 : currentAge + 2;
}

/**
 * Traditional Chinese age using ICU Chinese relatedYear:
 * age = currentRelatedYear − birthRelatedYear + 1
 * (1 at birth; +1 each Chinese New Year).
 */
export function calculateChineseTraditionalAge(
  birthDate: Date,
  currentDate: Date
): {
  age: number;
  birthLunar: ReturnType<typeof convertGregorianToChineseLunarDate>;
  currentLunar: ReturnType<typeof convertGregorianToChineseLunarDate>;
} {
  if (currentDate.getTime() < birthDate.getTime()) {
    throw new Error('Current date is before birth date');
  }
  const birthLunar = convertGregorianToChineseLunarDate(birthDate);
  const currentLunar = convertGregorianToChineseLunarDate(currentDate);
  const age = currentLunar.relatedYear - birthLunar.relatedYear + 1;
  if (!Number.isFinite(age) || age < 1) {
    throw new Error('Unable to compute traditional Chinese age');
  }
  return { age, birthLunar, currentLunar };
}

/**
 * Completed Hijri years (Umm al-Qura), birthday-style:
 * year diff, minus 1 if Hijri month/day of current is before birth month/day.
 */
export function calculateHijriAge(
  birthDate: Date,
  currentDate: Date
): {
  age: number;
  birthHijri: ReturnType<typeof convertGregorianToHijriDate>;
  currentHijri: ReturnType<typeof convertGregorianToHijriDate>;
} {
  if (currentDate.getTime() < birthDate.getTime()) {
    throw new Error('Current date is before birth date');
  }
  const birthHijri = convertGregorianToHijriDate(birthDate);
  const currentHijri = convertGregorianToHijriDate(currentDate);
  let age = currentHijri.year - birthHijri.year;
  if (
    currentHijri.month < birthHijri.month ||
    (currentHijri.month === birthHijri.month &&
      currentHijri.day < birthHijri.day)
  ) {
    age -= 1;
  }
  if (!Number.isFinite(age) || age < 0) {
    throw new Error('Unable to compute Hijri age');
  }
  return { age, birthHijri, currentHijri };
}

export function gregorianCompletedAge(
  birthDate: Date,
  currentDate: Date
): number {
  let age = currentDate.getFullYear() - birthDate.getFullYear();
  const m = currentDate.getMonth() - birthDate.getMonth();
  if (
    m < 0 ||
    (m === 0 && currentDate.getDate() < birthDate.getDate())
  ) {
    age -= 1;
  }
  return Math.max(0, age);
}

export function buildChineseCurrentAgeResult(
  currentAge: number,
  chineseNewYearOccurred: boolean
): LunarAgeResult {
  const age = calculateChineseAgeFromCurrentAge(
    currentAge,
    chineseNewYearOccurred
  );
  return {
    calendarType: 'chinese',
    age,
    calculationMethod: 'Traditional simplified age convention',
    primaryLabel: `${age} Chinese lunar year${age === 1 ? '' : 's'}`,
    secondaryLines: [
      `Your current (Gregorian) age: ${currentAge}`,
      `Chinese New Year has occurred: ${chineseNewYearOccurred ? 'Yes' : 'No'}`,
      `Formula: ${currentAge} + ${chineseNewYearOccurred ? 1 : 2} = ${age}`,
    ],
    birthCalendarDate: null,
    currentCalendarDate: null,
    explanation:
      'Simplified convention: add 1 if Chinese New Year has already occurred this year, otherwise add 2. For New Year boundaries from a birth date, use date-of-birth mode.',
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function buildChineseBirthDateResult(
  birthIso: string,
  currentIso: string
): LunarAgeResult {
  const birth = parseIsoDate(birthIso);
  const current = parseIsoDate(currentIso);
  if (!birth || !current) throw new Error('Invalid date');
  const { age, birthLunar, currentLunar } = calculateChineseTraditionalAge(
    birth,
    current
  );
  const gAge = gregorianCompletedAge(birth, current);
  return {
    calendarType: 'chinese',
    age,
    calculationMethod: 'Birth date · Chinese New Year / relatedYear boundaries',
    primaryLabel: `${age} Chinese lunar year${age === 1 ? '' : 's'}`,
    secondaryLines: [
      `Gregorian age (completed years): ${gAge}`,
      `Birth lunar: ${birthLunar.label}`,
      `As-of lunar: ${currentLunar.label}`,
    ],
    birthCalendarDate: birthLunar.label,
    currentCalendarDate: currentLunar.label,
    explanation:
      'Traditional Chinese age = current Chinese relatedYear − birth relatedYear + 1 (ICU Chinese calendar).',
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function buildHijriBirthDateResult(
  birthIso: string,
  currentIso: string
): LunarAgeResult {
  const birth = parseIsoDate(birthIso);
  const current = parseIsoDate(currentIso);
  if (!birth || !current) throw new Error('Invalid date');
  const { age, birthHijri, currentHijri } = calculateHijriAge(birth, current);
  const gAge = gregorianCompletedAge(birth, current);
  return {
    calendarType: 'hijri',
    age,
    calculationMethod: 'Completed Hijri years (Umm al-Qura)',
    primaryLabel: `${age} Hijri year${age === 1 ? '' : 's'}`,
    secondaryLines: [
      `Gregorian age (completed years): ${gAge}`,
      `Birth Hijri: ${birthHijri.label}`,
      `As-of Hijri: ${currentHijri.label}`,
    ],
    birthCalendarDate: birthHijri.label,
    currentCalendarDate: currentHijri.label,
    explanation:
      'Hijri age counts completed years on the Umm al-Qura calendar (Intl). Conventions and moon-sighting may differ by community.',
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: LunarAgeResult,
  pageUrl: string
): string {
  const cal: LunarCalendarType = result.calendarType;
  return [
    'Lunar Age Calculator — Omega Calculators',
    '',
    `Calendar: ${cal === 'chinese' ? 'Chinese' : 'Hijri'}`,
    `Method: ${result.calculationMethod}`,
    `Result: ${result.primaryLabel}`,
    ...result.secondaryLines,
    result.explanation,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
