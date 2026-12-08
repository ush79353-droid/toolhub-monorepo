import {
  buildGradeCurveResult,
  parseGrade,
  validateMaximumGrade,
} from './calculation';
import {
  MAX_STUDENTS,
  MIN_STUDENTS,
  compatibleRescales,
  createStudentRow,
  type GradeCurveFieldErrors,
  type GradeCurveInput,
  type GradeCurveResult,
  type StudentRow,
} from './types';

export function validateGradeCurveInput(
  input: GradeCurveInput,
): GradeCurveFieldErrors {
  const errors: GradeCurveFieldErrors = {};
  const maxRaw = input.highestPossible.trim();
  if (maxRaw) {
    const n = Number(maxRaw);
    if (!validateMaximumGrade(n)) {
      errors.highestPossible = 'Enter a highest possible grade greater than 0.';
    }
  }

  const max =
    maxRaw && validateMaximumGrade(Number(maxRaw)) ? Number(maxRaw) : null;

  if (input.newMin.trim()) {
    const n = Number(input.newMin);
    if (!Number.isFinite(n)) errors.newMin = 'Enter a valid new minimum.';
  }

  if (
    (input.rescale === 'fixed' || input.method === 'linear') &&
    input.bonusPoints.trim()
  ) {
    const n = Number(input.bonusPoints);
    if (!Number.isFinite(n)) {
      errors.bonusPoints = 'Enter a numeric bonus (may be negative).';
    }
  }

  if (input.rescale === 'fixed' && input.bonusPoints.trim()) {
    const n = Number(input.bonusPoints);
    if (!Number.isFinite(n)) {
      errors.bonusPoints = 'Enter a numeric bonus (may be negative).';
    }
  }

  if (
    (input.rescale === 'target-mean' || input.method === 'bell') &&
    input.targetMean.trim()
  ) {
    const n = Number(input.targetMean);
    if (!Number.isFinite(n) || n < 0) {
      errors.targetMean = 'Enter a target mean ≥ 0.';
    } else if (max != null && n > max + 1e-9) {
      errors.targetMean = `Target mean cannot exceed highest possible (${max}).`;
    }
  }

  if (input.method === 'bell' && input.targetSd.trim()) {
    const n = Number(input.targetSd);
    if (!Number.isFinite(n) || !(n > 0)) {
      errors.targetSd = 'Enter a target standard deviation greater than 0.';
    }
  }

  if (!compatibleRescales(input.method).includes(input.rescale)) {
    errors.form = 'Selected rescale option is not compatible with this method.';
  }

  const studentErrors: Record<string, string> = {};
  for (const s of input.students) {
    if (!s.grade.trim()) continue;
    const g = parseGrade(s.grade);
    if (g == null || g < 0) {
      studentErrors[s.id] = 'Enter a grade ≥ 0.';
    } else if (max != null && g > max + 1e-9) {
      studentErrors[s.id] = `Grade exceeds highest possible (${max}).`;
    }
  }
  if (Object.keys(studentErrors).length > 0) errors.students = studentErrors;

  return errors;
}

export function evaluateGradeCurve(input: GradeCurveInput): {
  errors: GradeCurveFieldErrors;
  result: GradeCurveResult | null;
  incomplete: boolean;
} {
  const errors = validateGradeCurveInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  if (!input.highestPossible.trim()) {
    return { errors, result: null, incomplete: true };
  }

  const filled = input.students.filter((s) => s.grade.trim());
  if (filled.length === 0) {
    return { errors, result: null, incomplete: true };
  }

  if (input.rescale === 'fixed' && !input.bonusPoints.trim()) {
    return { errors, result: null, incomplete: true };
  }
  if (input.rescale === 'target-mean' && !input.targetMean.trim()) {
    return { errors, result: null, incomplete: true };
  }
  if (input.method === 'bell' && input.rescale !== 'fixed') {
    if (!input.targetMean.trim() || !input.targetSd.trim()) {
      return { errors, result: null, incomplete: true };
    }
  }

  const highestPossible = Number(input.highestPossible);
  const newMin = input.newMin.trim() ? Number(input.newMin) : 0;
  const bonusPoints = input.bonusPoints.trim()
    ? Number(input.bonusPoints)
    : 0;
  const targetMean = input.targetMean.trim()
    ? Number(input.targetMean)
    : 0;
  const targetSd = input.targetSd.trim() ? Number(input.targetSd) : 1;

  const result = buildGradeCurveResult({
    method: input.method,
    rescale: input.rescale,
    highestPossible,
    newMin,
    bonusPoints,
    targetMean,
    targetSd,
    students: input.students,
  });

  return { errors, result, incomplete: result == null };
}

export function applyGradeCurveEdit(
  prev: GradeCurveInput,
  patch: Partial<GradeCurveInput>,
): GradeCurveInput {
  return { ...prev, ...patch };
}

export function updateStudent(
  rows: StudentRow[],
  id: string,
  grade: string,
): StudentRow[] {
  return rows.map((r) => (r.id === id ? { ...r, grade } : r));
}

export function addStudent(rows: StudentRow[]): StudentRow[] {
  if (rows.length >= MAX_STUDENTS) return rows;
  return [...rows, createStudentRow()];
}

export function removeStudent(rows: StudentRow[], id: string): StudentRow[] {
  if (rows.length <= MIN_STUDENTS) return rows;
  return rows.filter((r) => r.id !== id);
}

export function clearStudentGrades(rows: StudentRow[]): StudentRow[] {
  return rows.map((r) => ({ ...r, grade: '' }));
}
