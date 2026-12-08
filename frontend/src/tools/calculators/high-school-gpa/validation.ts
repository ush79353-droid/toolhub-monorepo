import {
  buildHsGpaResult,
  convertGradeToPoints,
  parseBonusMap,
  parseCredits,
  validateCustomGradingScale,
} from './calculation';
import {
  MAX_COURSES,
  MAX_NAME_LEN,
  MIN_COURSES,
  createBlankInput,
  createCourseRow,
  usesCourseBonuses,
  type CourseRow,
  type CourseType,
  type HsGpaFieldErrors,
  type HsGpaInput,
  type HsGpaResult,
} from './types';

export function validateCourseInputs(input: HsGpaInput): HsGpaFieldErrors {
  const errors: HsGpaFieldErrors = {};

  if (!parseBonusMap(input.bonuses)) {
    errors.bonuses = 'Course bonuses must be non-negative numbers.';
  }

  if (input.scale === 'custom') {
    const customErr = validateCustomGradingScale(input.customScale);
    if (customErr) errors.customScale = customErr;
  }

  const courseErrors: NonNullable<HsGpaFieldErrors['courses']> = {};
  for (const c of input.courses) {
    const row: {
      grade?: string;
      credits?: string;
      name?: string;
      type?: string;
    } = {};
    if (c.name.trim().length > MAX_NAME_LEN) {
      row.name = `Name must be ≤ ${MAX_NAME_LEN} characters.`;
    }
    if (
      c.grade.trim() &&
      convertGradeToPoints(c.grade, input.scale, input.customScale) == null
    ) {
      row.grade =
        input.scale === 'percent'
          ? 'Enter a percentage 0–100.'
          : 'Select a valid letter grade.';
    }
    if (c.credits.trim() && parseCredits(c.credits) == null) {
      row.credits = 'Enter credits greater than 0.';
    }
    if (c.grade.trim() && !c.credits.trim()) {
      row.credits = 'Enter credit hours.';
    }
    if (c.credits.trim() && !c.grade.trim()) {
      row.grade = 'Enter a grade.';
    }
    if (Object.keys(row).length > 0) courseErrors[c.id] = row;
  }
  if (Object.keys(courseErrors).length > 0) errors.courses = courseErrors;
  return errors;
}

export function evaluateHsGpa(input: HsGpaInput): {
  errors: HsGpaFieldErrors;
  result: HsGpaResult | null;
  incomplete: boolean;
} {
  const errors = validateCourseInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const hasValid = input.courses.some(
    (c) =>
      convertGradeToPoints(c.grade, input.scale, input.customScale) != null &&
      parseCredits(c.credits) != null,
  );
  if (!hasValid) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildHsGpaResult({
    method: input.method,
    scale: input.scale,
    courses: input.courses,
    bonuses: input.bonuses,
    customScale: input.customScale,
  });

  if (!result) {
    return {
      errors: { form: 'Unable to calculate GPA from the provided courses.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function applyHsGpaEdit(
  prev: HsGpaInput,
  patch: Partial<HsGpaInput>,
): HsGpaInput {
  return { ...prev, ...patch };
}

export function updateCourse(
  courses: CourseRow[],
  id: string,
  patch: Partial<CourseRow>,
): CourseRow[] {
  return courses.map((c) => (c.id === id ? { ...c, ...patch } : c));
}

export function addCourse(courses: CourseRow[]): CourseRow[] {
  if (courses.length >= MAX_COURSES) return courses;
  return [...courses, createCourseRow()];
}

export function removeCourse(courses: CourseRow[], id: string): CourseRow[] {
  if (courses.length <= MIN_COURSES) return courses;
  return courses.filter((c) => c.id !== id);
}

export function resetCalculator(): HsGpaInput {
  return createBlankInput();
}

export { usesCourseBonuses };
export type { CourseType };
