import {
  convertGradeToNumeric,
  buildGwaResult,
  parseUnits,
} from './calculation';
import {
  MAX_COURSES,
  MAX_NAME_LEN,
  MIN_COURSES,
  createCourseRow,
  type CourseRow,
  type GradingSystemId,
  type GwaFieldErrors,
  type GwaInput,
  type GwaResult,
} from './types';

export function validateGwaInput(input: GwaInput): GwaFieldErrors {
  const errors: GwaFieldErrors = {};
  const courseErrors: NonNullable<GwaFieldErrors['courses']> = {};

  for (const c of input.courses) {
    const row: { grade?: string; units?: string; name?: string } = {};
    if (c.name.trim().length > MAX_NAME_LEN) {
      row.name = `Name must be ≤ ${MAX_NAME_LEN} characters.`;
    }
    if (c.grade.trim() && convertGradeToNumeric(c.grade, input.system) == null) {
      if (input.system === 'percentage') {
        row.grade = 'Enter a percentage 0–100.';
      } else if (input.system === 'gradePoint5') {
        row.grade = 'Enter a grade point between 0.00 and 5.00.';
      } else {
        row.grade = 'Select a valid letter grade for this system.';
      }
    }
    if (c.units.trim() && parseUnits(c.units) == null) {
      row.units = 'Enter academic units greater than 0.';
    }
    if (c.grade.trim() && !c.units.trim()) {
      row.units = 'Enter academic units.';
    }
    if (c.units.trim() && !c.grade.trim()) {
      row.grade = 'Enter a course grade.';
    }
    if (Object.keys(row).length > 0) courseErrors[c.id] = row;
  }

  if (Object.keys(courseErrors).length > 0) errors.courses = courseErrors;
  return errors;
}

export function evaluateGwa(input: GwaInput): {
  errors: GwaFieldErrors;
  result: GwaResult | null;
  incomplete: boolean;
} {
  const errors = validateGwaInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const hasValidCourse = input.courses.some(
    (c) =>
      convertGradeToNumeric(c.grade, input.system) != null &&
      parseUnits(c.units) != null,
  );
  if (!hasValidCourse) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildGwaResult({
    system: input.system,
    courses: input.courses,
  });

  if (!result) {
    return {
      errors: { form: 'Unable to calculate GWA from the provided courses.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function applyGwaEdit(
  prev: GwaInput,
  patch: Partial<GwaInput>,
): GwaInput {
  if (patch.system != null && patch.system !== prev.system) {
    // Switch systems: keep names/units, clear incompatible grades.
    const courses = (patch.courses ?? prev.courses).map((c) => ({
      ...c,
      grade: '',
    }));
    return { ...prev, ...patch, system: patch.system, courses };
  }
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

export function resetGWACalculator(
  system: GradingSystemId = 'gradePoint5',
): GwaInput {
  return {
    system,
    courses: [createCourseRow('', '', ''), createCourseRow('', '', '')],
  };
}
