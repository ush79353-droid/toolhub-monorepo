/**
 * What Grade Was I in Year Calculator — US K–12 progression by school year.
 * Grade index: Kindergarten=0 … 12th Grade=12.
 */

export type GradeId =
  | 'kindergarten'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | '11'
  | '12';

export interface GradeOption {
  id: GradeId;
  label: string;
  index: number;
}

export const GRADE_OPTIONS: readonly GradeOption[] = [
  { id: 'kindergarten', label: 'Kindergarten', index: 0 },
  { id: '1', label: '1st Grade', index: 1 },
  { id: '2', label: '2nd Grade', index: 2 },
  { id: '3', label: '3rd Grade', index: 3 },
  { id: '4', label: '4th Grade', index: 4 },
  { id: '5', label: '5th Grade', index: 5 },
  { id: '6', label: '6th Grade', index: 6 },
  { id: '7', label: '7th Grade', index: 7 },
  { id: '8', label: '8th Grade', index: 8 },
  { id: '9', label: '9th Grade', index: 9 },
  { id: '10', label: '10th Grade', index: 10 },
  { id: '11', label: '11th Grade', index: 11 },
  { id: '12', label: '12th Grade', index: 12 },
];

export type HsClassification =
  | 'Freshman'
  | 'Sophomore'
  | 'Junior'
  | 'Senior'
  | null;

export type GradeStatus = 'in_grade' | 'not_started' | 'completed';

export const MODEL_NOTE =
  'Years elapsed = year of interest − school year beginning. Grade index = starting grade index + years elapsed (Kindergarten = 0 … 12th = 12). Assumes one grade advance per school year. High school names: 9 Freshman, 10 Sophomore, 11 Junior, 12 Senior.';

export const DISCLAIMER =
  'Estimate only. Actual grade may differ by district, starting age, retention, acceleration, transfers, and school calendar dates.';

export const GUIDANCE_NOTE =
  'Please note that this calculator assumes the school year advances by one grade each year. Your actual grade may differ depending on the school system, starting age, and other educational circumstances.';

/** Inclusive year range for dropdowns (data-driven). */
export const YEAR_RANGE_START = 1950;

export function yearRangeEnd(nowYear = new Date().getFullYear()): number {
  return nowYear + 30;
}

export function buildYearOptions(
  nowYear = new Date().getFullYear()
): readonly number[] {
  const end = yearRangeEnd(nowYear);
  const years: number[] = [];
  for (let y = end; y >= YEAR_RANGE_START; y -= 1) years.push(y);
  return years;
}

export interface WhatGradeWasIInYearInput {
  startingGradeId: GradeId;
  schoolYearBeginning: string;
  yearOfInterest: string;
}

export interface WhatGradeWasIInYearResult {
  startingGradeId: GradeId;
  startingGradeLabel: string;
  schoolYearBeginning: number;
  yearOfInterest: number;
  yearsElapsed: number;
  gradeIndex: number;
  status: GradeStatus;
  gradeLabel: string;
  hsClassification: HsClassification;
  primaryLabel: string;
  detailLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type WhatGradeWasIInYearFieldErrors = {
  form?: string;
  startingGradeId?: string;
  schoolYearBeginning?: string;
  yearOfInterest?: string;
};

export function createEmptyInput(): WhatGradeWasIInYearInput {
  return {
    startingGradeId: 'kindergarten',
    schoolYearBeginning: '2016',
    yearOfInterest: '',
  };
}

export function createBlankInput(): WhatGradeWasIInYearInput {
  return createEmptyInput();
}

export function getGradeOption(id: GradeId): GradeOption {
  return GRADE_OPTIONS.find((g) => g.id === id) ?? GRADE_OPTIONS[0]!;
}

export function labelForIndex(index: number): string {
  if (index === 0) return 'Kindergarten';
  if (index === 1) return '1st Grade';
  if (index === 2) return '2nd Grade';
  if (index === 3) return '3rd Grade';
  if (index >= 4 && index <= 12) return `${index}th Grade`;
  return `Grade ${index}`;
}

export function hsClassificationForIndex(index: number): HsClassification {
  if (index === 9) return 'Freshman';
  if (index === 10) return 'Sophomore';
  if (index === 11) return 'Junior';
  if (index === 12) return 'Senior';
  return null;
}
