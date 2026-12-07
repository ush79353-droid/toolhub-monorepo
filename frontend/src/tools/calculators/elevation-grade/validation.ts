import {
  calculateElevationGradeFromAngleRun,
  calculateElevationGradeFromGradeRun,
  calculateElevationGradeFromPercentRun,
  calculateElevationGradeFromRiseRun,
} from './calculation';
import type {
  ElevationGradeFieldErrors,
  ElevationGradeInput,
  ElevationGradeResult,
} from './types';

export type ElevationGradeEditedField =
  | 'riseM'
  | 'runM'
  | 'grade'
  | 'gradePercent'
  | 'angleDeg';

export interface ElevationGradeValidation {
  isValid: boolean;
  errors: ElevationGradeFieldErrors;
  result: ElevationGradeResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateElevationGradeInput(
  input: ElevationGradeInput,
  edited: ElevationGradeEditedField = 'riseM',
): ElevationGradeValidation {
  if (
    input.riseM.trim() === '' &&
    input.runM.trim() === '' &&
    input.grade.trim() === ''
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ElevationGradeFieldErrors = {};
  const rise = parseNum(input.riseM);
  const run = parseNum(input.runM);
  const grade = parseNum(input.grade);
  const pct = parseNum(input.gradePercent);
  const ang = parseNum(input.angleDeg);

  try {
    let result: ElevationGradeResult;
    if (edited === 'grade' && !grade.blank && grade.value !== null) {
      if (grade.value < 0) throw new Error('Grade must be non-negative.');
      const runM =
        !run.blank && run.value !== null && run.value > 0 ? run.value : 20;
      result = calculateElevationGradeFromGradeRun(grade.value, runM);
    } else if (edited === 'gradePercent' && !pct.blank && pct.value !== null) {
      if (pct.value < 0) throw new Error('Percent must be non-negative.');
      const runM =
        !run.blank && run.value !== null && run.value > 0 ? run.value : 20;
      result = calculateElevationGradeFromPercentRun(pct.value, runM);
    } else if (edited === 'angleDeg' && !ang.blank && ang.value !== null) {
      const runM =
        !run.blank && run.value !== null && run.value > 0 ? run.value : 20;
      result = calculateElevationGradeFromAngleRun(ang.value, runM);
    } else {
      if (rise.blank || rise.invalid || rise.value === null || rise.value < 0) {
        errors.riseM = 'Enter a non-negative rise.';
      }
      if (run.blank || run.invalid || run.value === null || !(run.value > 0)) {
        errors.runM = 'Enter a positive run.';
      }
      if (Object.keys(errors).length > 0) {
        return { isValid: false, errors, result: null };
      }
      result = calculateElevationGradeFromRiseRun(rise.value!, run.value!);
    }
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate elevation grade.',
      },
      result: null,
    };
  }
}
