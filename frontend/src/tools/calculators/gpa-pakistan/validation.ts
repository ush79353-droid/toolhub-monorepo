import {
  buildPkGpaResult,
  convertLetterGradeToPoints,
  parseCredits,
  validateCustomGradingScale,
} from './calculation';
import {
  MAX_COURSES,
  MIN_COURSES,
  createCourseRow,
  scaleMax,
  type CourseRow,
  type PkGpaFieldErrors,
  type PkGpaInput,
  type PkGpaResult,
} from './types';

function parseNonNegative(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parseGpaInScale(raw: string, max: number): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > max + 1e-9) return null;
  return n;
}

export function validateGPAInputs(input: PkGpaInput): PkGpaFieldErrors {
  const errors: PkGpaFieldErrors = {};
  const max = scaleMax(input.scale, input.universityScale);

  if (input.scale === 'university') {
    const customErr = validateCustomGradingScale(input.universityScale);
    if (customErr) errors.universityScale = customErr;
  }

  if (input.mode === 'cumulative') {
    if (
      input.previousCgpa.trim() &&
      parseGpaInScale(input.previousCgpa, max) == null
    ) {
      errors.previousCgpa = `Enter a CGPA between 0 and ${max}.`;
    }
    if (
      input.previousCredits.trim() &&
      parseNonNegative(input.previousCredits) == null
    ) {
      errors.previousCredits = 'Enter credits ≥ 0.';
    }
    if (input.previousCgpa.trim() && !input.previousCredits.trim()) {
      errors.previousCredits = 'Enter previously completed credits.';
    }
    if (input.previousCredits.trim() && !input.previousCgpa.trim()) {
      errors.previousCgpa = 'Enter previous CGPA.';
    }
    if (
      input.semesterGpa.trim() &&
      parseGpaInScale(input.semesterGpa, max) == null
    ) {
      errors.semesterGpa = `Enter a semester GPA between 0 and ${max}.`;
    }
    if (
      input.semesterCredits.trim() &&
      parseCredits(input.semesterCredits) == null
    ) {
      errors.semesterCredits = 'Enter semester credits greater than 0.';
    }
    if (input.semesterGpa.trim() && !input.semesterCredits.trim()) {
      errors.semesterCredits = 'Enter new semester credit hours.';
    }
    if (input.semesterCredits.trim() && !input.semesterGpa.trim()) {
      errors.semesterGpa = 'Enter new semester GPA.';
    }
    return errors;
  }

  const courseErrors: NonNullable<PkGpaFieldErrors['courses']> = {};
  for (const c of input.courses) {
    const empty = !c.grade.trim() && !c.credits.trim();
    if (empty) continue;
    const row: { grade?: string; credits?: string } = {};
    if (
      c.grade.trim() &&
      convertLetterGradeToPoints(
        c.grade,
        input.scale,
        input.universityScale,
      ) == null
    ) {
      row.grade = 'Select a grade valid for this scale.';
    }
    if (c.credits.trim() && parseCredits(c.credits) == null) {
      row.credits = 'Enter credit hours greater than 0.';
    }
    if (c.grade.trim() && !c.credits.trim()) {
      row.credits = 'Enter credit hours.';
    }
    if (c.credits.trim() && !c.grade.trim()) {
      row.grade = 'Select a grade.';
    }
    if (Object.keys(row).length > 0) courseErrors[c.id] = row;
  }
  if (Object.keys(courseErrors).length > 0) errors.courses = courseErrors;
  return errors;
}

export function evaluatePkGpa(input: PkGpaInput): {
  errors: PkGpaFieldErrors;
  result: PkGpaResult | null;
  incomplete: boolean;
} {
  const errors = validateGPAInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const max = scaleMax(input.scale, input.universityScale);

  if (input.mode === 'cumulative') {
    if (
      !input.previousCgpa.trim() ||
      !input.previousCredits.trim() ||
      !input.semesterGpa.trim() ||
      !input.semesterCredits.trim()
    ) {
      return { errors, result: null, incomplete: true };
    }
    const previousCgpa = parseGpaInScale(input.previousCgpa, max);
    const previousCredits = parseNonNegative(input.previousCredits);
    const semesterGpa = parseGpaInScale(input.semesterGpa, max);
    const semesterCredits = parseCredits(input.semesterCredits);
    if (
      previousCgpa == null ||
      previousCredits == null ||
      semesterGpa == null ||
      semesterCredits == null
    ) {
      return { errors, result: null, incomplete: true };
    }
    const result = buildPkGpaResult({
      mode: input.mode,
      scale: input.scale,
      courses: input.courses,
      universityScale: input.universityScale,
      previousCgpa,
      previousCredits,
      semesterGpa,
      semesterCredits,
    });
    return { errors, result, incomplete: result == null };
  }

  const hasValid = input.courses.some(
    (c) =>
      convertLetterGradeToPoints(
        c.grade,
        input.scale,
        input.universityScale,
      ) != null && parseCredits(c.credits) != null,
  );
  if (!hasValid) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildPkGpaResult({
    mode: input.mode,
    scale: input.scale,
    courses: input.courses,
    universityScale: input.universityScale,
    previousCgpa: null,
    previousCredits: 0,
    semesterGpa: null,
    semesterCredits: 0,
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

export function applyPkGpaEdit(
  prev: PkGpaInput,
  patch: Partial<PkGpaInput>,
): PkGpaInput {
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

export function clearCourse(courses: CourseRow[], id: string): CourseRow[] {
  return courses.map((c) =>
    c.id === id ? { ...c, grade: '', credits: '' } : c,
  );
}
