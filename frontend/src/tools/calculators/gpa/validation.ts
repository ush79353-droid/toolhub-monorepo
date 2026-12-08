import {
  buildGpaResult,
  convertGradeToPoints,
  parseCredits,
  validateCustomGradingScale,
  validateCourseGradePoints,
} from './calculation';
import {
  MAX_COURSES,
  MAX_NAME_LEN,
  MIN_COURSES,
  createCourseRow,
  gradeEntryKind,
  scaleMax,
  usesCourseRows,
  type CourseRow,
  type GpaFieldErrors,
  type GpaInput,
  type GpaResult,
} from './types';

function parseNonNegative(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parseGpaInScale(
  raw: string,
  max: number,
): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!validateCourseGradePoints(n, max)) return null;
  return n;
}

export function validateGpaInput(input: GpaInput): GpaFieldErrors {
  const errors: GpaFieldErrors = {};
  const max = scaleMax(input.scale, input.customScale);
  const entry = gradeEntryKind(input.mode, input.scale);

  if (input.scale === 'custom') {
    const customErr = validateCustomGradingScale(input.customScale);
    if (customErr) errors.customScale = customErr;
  }

  if (input.mode === 'cumulative') {
    if (
      input.previousGpa.trim() &&
      parseGpaInScale(input.previousGpa, max) == null
    ) {
      errors.previousGpa = `Enter a GPA between 0 and ${max}.`;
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

  const courseErrors: NonNullable<GpaFieldErrors['courses']> = {};
  for (const c of input.courses) {
    const row: { grade?: string; credits?: string; name?: string } = {};
    if (c.name.trim().length > MAX_NAME_LEN) {
      row.name = `Name must be ≤ ${MAX_NAME_LEN} characters.`;
    }
    if (
      c.grade.trim() &&
      convertGradeToPoints(c.grade, input.scale, entry, input.customScale) ==
        null
    ) {
      if (entry === 'percent') {
        row.grade = 'Enter a percentage 0–100.';
      } else if (entry === 'points') {
        row.grade = `Enter grade points between 0 and ${max}.`;
      } else {
        row.grade = 'Select a valid letter grade for this scale.';
      }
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

export function evaluateGpa(input: GpaInput): {
  errors: GpaFieldErrors;
  result: GpaResult | null;
  incomplete: boolean;
} {
  const errors = validateGpaInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const max = scaleMax(input.scale, input.customScale);
  const entry = gradeEntryKind(input.mode, input.scale);

  if (input.mode === 'cumulative') {
    if (
      !input.previousGpa.trim() ||
      !input.previousCredits.trim() ||
      !input.semesterGpa.trim() ||
      !input.semesterCredits.trim()
    ) {
      return { errors, result: null, incomplete: true };
    }
    const previousGpa = parseGpaInScale(input.previousGpa, max);
    const previousCredits = parseNonNegative(input.previousCredits);
    const semesterGpa = parseGpaInScale(input.semesterGpa, max);
    const semesterCredits = parseCredits(input.semesterCredits);
    if (
      previousGpa == null ||
      previousCredits == null ||
      semesterGpa == null ||
      semesterCredits == null
    ) {
      return { errors, result: null, incomplete: true };
    }
    const result = buildGpaResult({
      mode: input.mode,
      scale: input.scale,
      courses: input.courses,
      entry,
      customScale: input.customScale,
      previousGpa,
      previousCredits,
      semesterGpa,
      semesterCredits,
    });
    return { errors, result, incomplete: result == null };
  }

  const hasValidCourse = input.courses.some(
    (c) =>
      convertGradeToPoints(c.grade, input.scale, entry, input.customScale) !=
        null && parseCredits(c.credits) != null,
  );
  if (!hasValidCourse) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildGpaResult({
    mode: input.mode,
    scale: input.scale,
    courses: input.courses,
    entry,
    customScale: input.customScale,
    previousGpa: null,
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

export function applyGpaEdit(
  prev: GpaInput,
  patch: Partial<GpaInput>,
): GpaInput {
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

export function duplicateCourse(
  courses: CourseRow[],
  id: string,
): CourseRow[] {
  if (courses.length >= MAX_COURSES) return courses;
  const src = courses.find((c) => c.id === id);
  if (!src) return courses;
  return [...courses, createCourseRow(src.name, src.grade, src.credits)];
}

export { usesCourseRows };
