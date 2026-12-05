/**
 * Graduation Calculator by Birthday — US K–12 estimate from DOB + jurisdiction cutoff.
 */

export const MODEL_NOTE =
  'Kindergarten entry uses the selected jurisdiction’s verified entrance cutoff (ECS June 2023). High school graduation year assumes uninterrupted K–12 progression: graduation calendar year = kindergarten fall start year + 13.';

export const DISCLAIMER =
  'This is an estimate based on available school-entry rules. Actual graduation timing may vary due to district policies, delayed or early enrollment, grade repetition, acceleration, transfers, and individual school circumstances.';

export const US_SYSTEM_NOTE =
  'Please note that this graduation year calculator is designed for the US education system. It assumes that students attend the usual number of years in each grade. Graduation dates may vary depending on the age cutoff, district rules, and individual school progression.';

export interface GraduationByBirthdayInput {
  jurisdictionId: string;
  birthDate: string;
}

export interface GradeMilestone {
  label: string;
  academicYearLabel: string;
  startYear: number;
}

export interface GraduationByBirthdayResult {
  jurisdictionId: string;
  jurisdictionName: string;
  birthDateIso: string;
  birthDateLabel: string;
  cutoffLabel: string;
  cutoffSource: string;
  ruleType: string;
  isDistrictEstimate: boolean;
  kindergartenStartYear: number;
  kindergartenAcademicYear: string;
  highSchoolStartYear: number;
  highSchoolAcademicYear: string;
  graduationYear: number;
  milestones: GradeMilestone[];
  explanation: string;
  modelNote: string;
  disclaimer: string;
  notes?: string;
}

export type GraduationFieldErrors = {
  jurisdictionId?: string;
  birthDate?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(): GraduationByBirthdayInput {
  return { jurisdictionId: '', birthDate: '' };
}

export function createBlankInput(): GraduationByBirthdayInput {
  return createEmptyInput();
}
