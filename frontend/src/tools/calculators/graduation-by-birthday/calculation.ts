import {
  compareCalendarDates,
  formatLongDate,
  getDaysInMonth,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import {
  getJurisdiction,
  type JurisdictionRule,
} from './jurisdictions';
import type {
  GradeMilestone,
  GraduationByBirthdayResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  parseDateOnly,
  formatLongDate,
  compareCalendarDates,
};

/** Years from kindergarten fall start to Grade 12 fall start. */
export const YEARS_K_TO_GRADE_12 = 12;

/**
 * Graduation calendar year relative to kindergarten fall start year K.
 * Grade 12 runs fall K+12 through spring K+13 → graduate in year K+13.
 */
export const YEARS_K_TO_GRADUATION = 13;

function toIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** nth birthday on or nearest valid day (Feb 29 → Feb 28 in non-leap years). */
export function nthBirthdayIso(birthIso: string, n: number): string {
  const birth = parseDateOnly(birthIso);
  if (!birth) throw new Error('Invalid birth date');
  const year = birth.year + n;
  const day = Math.min(birth.day, getDaysInMonth(year, birth.month));
  return toIso(year, birth.month, day);
}

export function cutoffIsoForStartYear(
  rule: JurisdictionRule,
  startYear: number
): string {
  const year = rule.cutoffInNextCalendarYear ? startYear + 1 : startYear;
  const day = Math.min(
    rule.cutoffDay,
    getDaysInMonth(year, rule.cutoffMonth)
  );
  return toIso(year, rule.cutoffMonth, day);
}

export function formatCutoffLabel(rule: JurisdictionRule): string {
  const months = [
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
  ];
  const monthName = months[rule.cutoffMonth - 1] ?? String(rule.cutoffMonth);
  const base = `${monthName} ${rule.cutoffDay}`;
  if (rule.ruleType === 'before') {
    return `Age ${rule.minAgeYears} before ${base}`;
  }
  if (rule.ruleType === 'districtDiscretion') {
    return `District discretion (estimate: age ${rule.minAgeYears} on or before ${base})`;
  }
  if (rule.cutoffInNextCalendarYear) {
    return `Age ${rule.minAgeYears} on or before ${base} of the school year`;
  }
  return `Age ${rule.minAgeYears} on or before ${base}`;
}

export function isEligibleForKindergarten(
  birthIso: string,
  startYear: number,
  rule: JurisdictionRule
): boolean {
  if (!isValidDate(birthIso)) return false;
  const fifth = nthBirthdayIso(birthIso, rule.minAgeYears);
  const cutoff = cutoffIsoForStartYear(rule, startYear);
  const cmp = compareCalendarDates(fifth, cutoff);
  if (rule.ruleType === 'before') return cmp < 0;
  // onOrBefore and districtDiscretion (using fallback cutoff)
  return cmp <= 0;
}

/**
 * First fall kindergarten start year for which the student meets the cutoff.
 */
export function findKindergartenStartYear(
  birthIso: string,
  rule: JurisdictionRule
): number {
  const birth = parseDateOnly(birthIso);
  if (!birth) throw new Error('Invalid birth date');

  const from = birth.year + rule.minAgeYears - 1;
  const to = birth.year + rule.minAgeYears + 4;
  for (let startYear = from; startYear <= to; startYear++) {
    if (isEligibleForKindergarten(birthIso, startYear, rule)) {
      return startYear;
    }
  }
  throw new Error('Unable to determine kindergarten entry year');
}

function academicYearLabel(startYear: number): string {
  return `${startYear}–${startYear + 1}`;
}

function buildMilestones(kStart: number): GradeMilestone[] {
  const rows: Array<{ label: string; offset: number }> = [
    { label: 'Kindergarten', offset: 0 },
    { label: 'Grade 1', offset: 1 },
    { label: 'Grade 5', offset: 5 },
    { label: 'Grade 6 (middle school)', offset: 6 },
    { label: 'Grade 9 (high school)', offset: 9 },
    { label: 'Grade 12', offset: YEARS_K_TO_GRADE_12 },
  ];
  return rows.map(({ label, offset }) => {
    const startYear = kStart + offset;
    return {
      label,
      startYear,
      academicYearLabel: academicYearLabel(startYear),
    };
  });
}

export function calculateGraduationYear(
  birthIso: string,
  jurisdictionId: string
): GraduationByBirthdayResult {
  if (!isValidDate(birthIso)) throw new Error('Invalid birth date');
  const rule = getJurisdiction(jurisdictionId);
  if (!rule) throw new Error('Unknown jurisdiction');

  const kStart = findKindergartenStartYear(birthIso, rule);
  const hsStart = kStart + 9;
  const graduationYear = kStart + YEARS_K_TO_GRADUATION;
  const isDistrict = rule.ruleType === 'districtDiscretion';

  const explanation = isDistrict
    ? `Based on a district-level estimate for ${rule.name} (no single statewide cutoff) and the standard kindergarten-to-Grade-12 progression, the estimated graduation year is ${graduationYear}.`
    : `Based on ${rule.name}'s school-entry requirements and the standard kindergarten-to-Grade-12 progression, the estimated graduation year is ${graduationYear}.`;

  return {
    jurisdictionId: rule.id,
    jurisdictionName: rule.name,
    birthDateIso: birthIso,
    birthDateLabel: formatLongDate(birthIso),
    cutoffLabel: formatCutoffLabel(rule),
    cutoffSource: rule.source,
    ruleType: rule.ruleType,
    isDistrictEstimate: isDistrict,
    kindergartenStartYear: kStart,
    kindergartenAcademicYear: academicYearLabel(kStart),
    highSchoolStartYear: hsStart,
    highSchoolAcademicYear: academicYearLabel(hsStart),
    graduationYear,
    milestones: buildMilestones(kStart),
    explanation,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    notes: rule.notes,
  };
}

export function formatResultSummary(
  result: GraduationByBirthdayResult,
  pageUrl: string
): string {
  return [
    'Graduation Calculator by Birthday — Omega Calculators',
    '',
    `Jurisdiction: ${result.jurisdictionName}`,
    `Date of birth: ${result.birthDateLabel}`,
    `School-entry rule: ${result.cutoffLabel}`,
    `Kindergarten (fall start): ${result.kindergartenAcademicYear}`,
    `High school entry: ${result.highSchoolAcademicYear}`,
    `Estimated graduation year: ${result.graduationYear}`,
    '',
    result.explanation,
    result.modelNote,
    result.disclaimer,
    result.notes ? result.notes : '',
    '',
    pageUrl,
  ]
    .filter((line) => line !== undefined)
    .join('\n');
}
