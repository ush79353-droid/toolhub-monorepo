import {
  buildMsGpaResult,
  getGradePoints,
  parseCredits,
  scaleMax,
  validateCustomGradingScale,
} from './calculation';
import {
  MAX_COURSES,
  MIN_COURSES,
  createBlankInput,
  createCourseRow,
  createDefaultInput,
  type CourseRow,
  type MsGpaFieldErrors,
  type MsGpaInput,
  type MsGpaResult,
} from './types';

function parseNonNegative(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parseGpa(raw: string, max: number): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > max + 1e-9) return null;
  return n;
}

export function validateCourseGrades(input: MsGpaInput): MsGpaFieldErrors {
  const errors: MsGpaFieldErrors = {};

  if (input.scale === 'custom') {
    const customErr = validateCustomGradingScale(input.customScale);
    if (customErr) errors.customScale = customErr;
  }

  const courseErrors: NonNullable<MsGpaFieldErrors['courses']> = {};
  for (const c of input.courses) {
    const row: { grade?: string; credits?: string } = {};
    if (
      c.grade.trim() &&
      getGradePoints(c.grade, input.scale, input.customScale) == null
    ) {
      row.grade = 'Select a valid letter grade.';
    }
    if (input.useWeighted) {
      if (c.credits.trim() && parseCredits(c.credits) == null) {
        row.credits = 'Enter credits greater than 0.';
      }
      if (c.grade.trim() && !c.credits.trim()) {
        row.credits = 'Enter credit hours.';
      }
    }
    if (Object.keys(row).length > 0) courseErrors[c.id] = row;
  }
  if (Object.keys(courseErrors).length > 0) errors.courses = courseErrors;

  if (input.showCumulative) {
    const max = scaleMax(input.scale, input.customScale);
    if (input.previousGpa.trim() && parseGpa(input.previousGpa, max) == null) {
      errors.previousGpa = `Enter a GPA between 0 and ${max}.`;
    }
    if (
      input.previousCredits.trim() &&
      parseNonNegative(input.previousCredits) == null
    ) {
      errors.previousCredits = 'Enter previous credits ≥ 0.';
    }
    if (input.previousGpa.trim() && !input.previousCredits.trim()) {
      errors.previousCredits = 'Enter previously completed credits.';
    }
    if (input.previousCredits.trim() && !input.previousGpa.trim()) {
      errors.previousGpa = 'Enter previous cumulative GPA.';
    }
  }

  return errors;
}

export function evaluateMsGpa(input: MsGpaInput): {
  errors: MsGpaFieldErrors;
  result: MsGpaResult | null;
  incomplete: boolean;
} {
  const errors = validateCourseGrades(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const hasValid = input.courses.some(
    (c) => getGradePoints(c.grade, input.scale, input.customScale) != null,
  );
  if (!hasValid) {
    return { errors, result: null, incomplete: true };
  }

  let previousGpa: number | null = null;
  let previousCredits = 0;
  let showCumulative = false;
  if (input.showCumulative) {
    if (input.previousGpa.trim() && input.previousCredits.trim()) {
      const max = scaleMax(input.scale, input.customScale);
      previousGpa = parseGpa(input.previousGpa, max);
      const pc = parseNonNegative(input.previousCredits);
      if (previousGpa == null || pc == null) {
        return { errors, result: null, incomplete: true };
      }
      previousCredits = pc;
      showCumulative = true;
    }
  }

  const result = buildMsGpaResult({
    scale: input.scale,
    useWeighted: input.useWeighted,
    courses: input.courses,
    customScale: input.customScale,
    showCumulative,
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

/** Append one empty course when the last row is graded and no empty rows remain. */
export function maybeAppendCourse(
  courses: CourseRow[],
  scale: MsGpaInput['scale'],
  customScale: MsGpaInput['customScale'],
): CourseRow[] {
  if (courses.length >= MAX_COURSES) return courses;
  if (courses.some((c) => !c.grade.trim())) return courses;
  const last = courses[courses.length - 1];
  if (!last || getGradePoints(last.grade, scale, customScale) == null) {
    return courses;
  }
  return [...courses, createCourseRow()];
}

export function applyMsGpaEdit(
  prev: MsGpaInput,
  patch: Partial<MsGpaInput>,
): MsGpaInput {
  const next: MsGpaInput = { ...prev, ...patch };
  if (patch.courses) {
    next.courses = maybeAppendCourse(
      patch.courses,
      next.scale,
      next.customScale,
    );
  }
  return next;
}

export function updateCourse(
  courses: CourseRow[],
  id: string,
  patch: Partial<CourseRow>,
): CourseRow[] {
  return courses.map((c) => (c.id === id ? { ...c, ...patch } : c));
}

export function removeCourse(courses: CourseRow[], id: string): CourseRow[] {
  if (courses.length <= MIN_COURSES) return courses;
  const next = courses.filter((c) => c.id !== id);
  return next.length >= MIN_COURSES ? next : courses;
}

export function resetGPACalculator(): MsGpaInput {
  return createDefaultInput();
}

export function clearGPACalculator(input: MsGpaInput): MsGpaInput {
  return createBlankInput(input.scale, input.useWeighted, input.customScale);
}
