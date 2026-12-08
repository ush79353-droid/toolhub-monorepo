import {
  buildCollegeGpaResult,
  convertGradeToPoints,
  parseCredits,
} from './calculation';
import {
  MAX_COURSES,
  MAX_NAME_LEN,
  MIN_COURSES,
  createCourseRow,
  scaleMax,
  type CollegeGpaFieldErrors,
  type CollegeGpaInput,
  type CollegeGpaResult,
  type CourseRow,
  type GradingScaleId,
} from './types';

function parseNonNegative(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parsePreviousGpa(
  raw: string,
  scale: GradingScaleId,
): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  const max = scaleMax(scale);
  if (!Number.isFinite(n) || n < 0 || n > max + 1e-9) return null;
  return n;
}

export function validateCollegeGpaInput(
  input: CollegeGpaInput,
): CollegeGpaFieldErrors {
  const errors: CollegeGpaFieldErrors = {};
  const courseErrors: NonNullable<CollegeGpaFieldErrors['courses']> = {};

  for (const c of input.courses) {
    const row: { grade?: string; credits?: string; name?: string } = {};
    if (c.name.trim().length > MAX_NAME_LEN) {
      row.name = `Name must be ≤ ${MAX_NAME_LEN} characters.`;
    }
    if (c.grade.trim() && convertGradeToPoints(c.grade, input.scale) == null) {
      row.grade =
        input.scale === 'percent'
          ? 'Enter a percentage 0–100.'
          : 'Select a valid letter grade for this scale.';
    }
    if (c.credits.trim() && parseCredits(c.credits) == null) {
      row.credits = 'Enter credits greater than 0.';
    }
    // Partial rows: grade without credits or vice versa
    if (c.grade.trim() && !c.credits.trim()) {
      row.credits = 'Enter credit hours.';
    }
    if (c.credits.trim() && !c.grade.trim()) {
      row.grade = 'Enter a grade.';
    }
    if (Object.keys(row).length > 0) courseErrors[c.id] = row;
  }

  if (Object.keys(courseErrors).length > 0) errors.courses = courseErrors;

  if (input.mode === 'cumulative') {
    if (
      input.previousGpa.trim() &&
      parsePreviousGpa(input.previousGpa, input.scale) == null
    ) {
      errors.previousGpa = `Enter a GPA between 0 and ${scaleMax(input.scale)}.`;
    }
    if (
      input.previousCredits.trim() &&
      parseNonNegative(input.previousCredits) == null
    ) {
      errors.previousCredits = 'Enter credits ≥ 0.';
    }
    if (input.previousGpa.trim() && !input.previousCredits.trim()) {
      errors.previousCredits = 'Enter previously completed credits.';
    }
    if (input.previousCredits.trim() && !input.previousGpa.trim()) {
      errors.previousGpa = 'Enter previous GPA.';
    }
  }

  return errors;
}

export function evaluateCollegeGpa(input: CollegeGpaInput): {
  errors: CollegeGpaFieldErrors;
  result: CollegeGpaResult | null;
  incomplete: boolean;
} {
  const errors = validateCollegeGpaInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const previousGpa =
    input.mode === 'cumulative' && input.previousGpa.trim()
      ? parsePreviousGpa(input.previousGpa, input.scale)
      : null;
  const previousCredits =
    input.mode === 'cumulative' && input.previousCredits.trim()
      ? (parseNonNegative(input.previousCredits) ?? 0)
      : 0;

  if (input.mode === 'cumulative' && input.previousGpa.trim()) {
    if (previousGpa == null) {
      return {
        errors: { previousGpa: 'Invalid previous GPA.' },
        result: null,
        incomplete: true,
      };
    }
  }

  const hasValidCourse = input.courses.some(
    (c) =>
      convertGradeToPoints(c.grade, input.scale) != null &&
      parseCredits(c.credits) != null,
  );

  if (input.mode === 'semester' && !hasValidCourse) {
    return { errors: {}, result: null, incomplete: true };
  }

  if (
    input.mode === 'cumulative' &&
    !hasValidCourse &&
    previousGpa == null
  ) {
    return { errors: {}, result: null, incomplete: true };
  }

  const result = buildCollegeGpaResult({
    mode: input.mode,
    scale: input.scale,
    courses: input.courses,
    previousGpa,
    previousCredits,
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

export function applyCollegeGpaEdit(
  prev: CollegeGpaInput,
  patch: Partial<CollegeGpaInput>,
): CollegeGpaInput {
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
