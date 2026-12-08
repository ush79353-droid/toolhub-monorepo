import {
  buildGraduationYearResult,
  getStartingGradeIndex,
  validateSchoolYear,
} from './calculation';
import {
  STARTING_GRADES,
  createBlankInput,
  createDefaultInput,
  type GraduationYearFieldErrors,
  type GraduationYearInput,
  type GraduationYearResult,
  type StartingGradeId,
} from './types';

export function validateGraduationYearInput(
  input: GraduationYearInput,
): GraduationYearFieldErrors {
  const errors: GraduationYearFieldErrors = {};

  if (!STARTING_GRADES.some((g) => g.id === input.startingGrade)) {
    errors.startingGrade = 'Select a valid starting grade.';
  }

  const yearRaw = input.schoolYearBegins.trim();
  if (yearRaw) {
    if (!/^\d{4}$/.test(yearRaw)) {
      errors.schoolYearBegins = 'Enter a four-digit calendar year.';
    } else {
      const y = Number(yearRaw);
      if (!validateSchoolYear(y)) {
        errors.schoolYearBegins = 'Enter a school year between 1900 and 2200.';
      }
    }
  }

  return errors;
}

export function evaluateGraduationYear(input: GraduationYearInput): {
  errors: GraduationYearFieldErrors;
  result: GraduationYearResult | null;
  incomplete: boolean;
} {
  const errors = validateGraduationYearInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  if (!input.schoolYearBegins.trim()) {
    return { errors, result: null, incomplete: true };
  }

  if (getStartingGradeIndex(input.startingGrade) == null) {
    return {
      errors: { startingGrade: 'Select a valid starting grade.' },
      result: null,
      incomplete: true,
    };
  }

  const result = buildGraduationYearResult({
    startingGrade: input.startingGrade,
    schoolYearBegins: Number(input.schoolYearBegins),
  });

  return { errors, result, incomplete: result == null };
}

export function applyGraduationYearEdit(
  prev: GraduationYearInput,
  patch: Partial<GraduationYearInput>,
): GraduationYearInput {
  return { ...prev, ...patch };
}

export function resetGraduationCalculator(): GraduationYearInput {
  return createDefaultInput();
}

export function clearGraduationCalculator(): GraduationYearInput {
  return createBlankInput();
}

export function isStartingGradeId(value: string): value is StartingGradeId {
  return STARTING_GRADES.some((g) => g.id === value);
}
