import {
  buildFinalGradeResult,
  parsePercent,
  validateCurrentGrade,
  validateExamScore,
  validateFinalExamWeight,
  validateTargetGrade,
} from './calculation';
import {
  MAX_ASSIGNMENTS,
  MAX_NAME_LEN,
  MIN_ASSIGNMENTS,
  createAssignmentRow,
  type AssignmentRow,
  type FinalGradeFieldErrors,
  type FinalGradeInput,
  type FinalGradeResult,
} from './types';

export function validateFinalGradeInput(
  input: FinalGradeInput,
): FinalGradeFieldErrors {
  const errors: FinalGradeFieldErrors = {};

  if (input.mode === 'final-course' || input.mode === 'required-exam') {
    if (input.currentGrade.trim()) {
      const n = parsePercent(input.currentGrade);
      if (n == null || !validateCurrentGrade(n)) {
        errors.currentGrade = 'Enter a current grade between 0 and 100.';
      }
    }
    if (input.examWeight.trim()) {
      const n = parsePercent(input.examWeight);
      if (n == null || !validateFinalExamWeight(n)) {
        errors.examWeight = 'Enter an exam weight between 0 and 100.';
      } else if (input.mode === 'required-exam' && !(n > 0)) {
        errors.examWeight =
          'Exam weight must be greater than 0 to solve for a required score.';
      }
    }
  }

  if (input.mode === 'final-course' && input.examScore.trim()) {
    const n = parsePercent(input.examScore);
    if (n == null || !validateExamScore(n)) {
      errors.examScore = 'Enter an exam score between 0 and 100.';
    }
  }

  if (input.mode === 'required-exam' && input.targetGrade.trim()) {
    const n = parsePercent(input.targetGrade);
    if (n == null || !validateTargetGrade(n)) {
      errors.targetGrade = 'Enter a target grade between 0 and 100.';
    }
  }

  if (input.mode === 'points') {
    if (input.pointsEarned.trim()) {
      const n = parsePercent(input.pointsEarned);
      if (n == null || !Number.isFinite(n) || n < 0) {
        errors.pointsEarned = 'Enter points earned ≥ 0.';
      }
    }
    if (input.pointsPossible.trim()) {
      const n = parsePercent(input.pointsPossible);
      if (n == null || !Number.isFinite(n) || !(n > 0)) {
        errors.pointsPossible = 'Enter total points greater than 0.';
      }
    }
    if (input.includeFinalExamPoints) {
      if (input.finalExamPointsEarned.trim()) {
        const n = parsePercent(input.finalExamPointsEarned);
        if (n == null || !Number.isFinite(n) || n < 0) {
          errors.finalExamPointsEarned = 'Enter final exam points earned ≥ 0.';
        }
      }
      if (input.finalExamPointsPossible.trim()) {
        const n = parsePercent(input.finalExamPointsPossible);
        if (n == null || !Number.isFinite(n) || !(n > 0)) {
          errors.finalExamPointsPossible =
            'Enter final exam points possible greater than 0.';
        }
      }
    }
  }

  if (input.mode === 'weighted') {
    const assignmentErrors: NonNullable<FinalGradeFieldErrors['assignments']> =
      {};
    for (const a of input.assignments) {
      const row: {
        name?: string;
        score?: string;
        maximum?: string;
        weight?: string;
      } = {};
      if (a.name.trim().length > MAX_NAME_LEN) {
        row.name = `Name must be ≤ ${MAX_NAME_LEN} characters.`;
      }
      const hasAny =
        a.score.trim() || a.maximum.trim() || a.weight.trim() || a.name.trim();
      if (!hasAny) continue;

      if (a.score.trim()) {
        const n = parsePercent(a.score);
        if (n == null || n < 0) row.score = 'Enter score ≥ 0.';
      } else if (a.maximum.trim() || a.weight.trim()) {
        row.score = 'Enter score earned.';
      }

      if (a.maximum.trim()) {
        const n = parsePercent(a.maximum);
        if (n == null || !(n > 0)) row.maximum = 'Maximum must be greater than 0.';
      } else if (a.score.trim() || a.weight.trim()) {
        row.maximum = 'Enter maximum points.';
      }

      if (a.weight.trim()) {
        const n = parsePercent(a.weight);
        if (n == null || n < 0) row.weight = 'Weight must be ≥ 0.';
      } else if (a.score.trim() || a.maximum.trim()) {
        row.weight = 'Enter weight %.';
      }

      if (
        a.score.trim() &&
        a.maximum.trim() &&
        !row.score &&
        !row.maximum
      ) {
        const score = parsePercent(a.score);
        const max = parsePercent(a.maximum);
        if (score != null && max != null && score > max) {
          row.score = 'Score exceeds maximum (extra credit not enabled).';
        }
      }

      if (Object.keys(row).length > 0) assignmentErrors[a.id] = row;
    }
    if (Object.keys(assignmentErrors).length > 0) {
      errors.assignments = assignmentErrors;
    }
  }

  return errors;
}

function resolvePointsTotals(input: FinalGradeInput): {
  earned: number | null;
  possible: number | null;
} {
  const baseEarned = input.pointsEarned.trim()
    ? parsePercent(input.pointsEarned)
    : null;
  const basePossible = input.pointsPossible.trim()
    ? parsePercent(input.pointsPossible)
    : null;
  if (!input.includeFinalExamPoints) {
    return { earned: baseEarned, possible: basePossible };
  }
  const fe = input.finalExamPointsEarned.trim()
    ? parsePercent(input.finalExamPointsEarned)
    : 0;
  const fp = input.finalExamPointsPossible.trim()
    ? parsePercent(input.finalExamPointsPossible)
    : 0;
  if (baseEarned == null || basePossible == null) {
    return { earned: baseEarned, possible: basePossible };
  }
  if (fe == null || fp == null) {
    return { earned: null, possible: null };
  }
  return { earned: baseEarned + fe, possible: basePossible + fp };
}

export function evaluateFinalGrade(input: FinalGradeInput): {
  errors: FinalGradeFieldErrors;
  result: FinalGradeResult | null;
  incomplete: boolean;
} {
  const errors = validateFinalGradeInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  if (input.mode === 'final-course') {
    if (
      !input.currentGrade.trim() ||
      !input.examWeight.trim() ||
      !input.examScore.trim()
    ) {
      return { errors, result: null, incomplete: true };
    }
    const currentGrade = parsePercent(input.currentGrade);
    const examWeight = parsePercent(input.examWeight);
    const examScore = parsePercent(input.examScore);
    const result = buildFinalGradeResult({
      mode: input.mode,
      currentGrade,
      examWeight,
      examScore,
      targetGrade: null,
      pointsEarned: null,
      pointsPossible: null,
      showLetterGrade: input.showLetterGrade,
      assignments: input.assignments,
    });
    return { errors, result, incomplete: result == null };
  }

  if (input.mode === 'required-exam') {
    if (
      !input.currentGrade.trim() ||
      !input.examWeight.trim() ||
      !input.targetGrade.trim()
    ) {
      return { errors, result: null, incomplete: true };
    }
    const currentGrade = parsePercent(input.currentGrade);
    const examWeight = parsePercent(input.examWeight);
    const targetGrade = parsePercent(input.targetGrade);
    const result = buildFinalGradeResult({
      mode: input.mode,
      currentGrade,
      examWeight,
      examScore: null,
      targetGrade,
      pointsEarned: null,
      pointsPossible: null,
      showLetterGrade: input.showLetterGrade,
      assignments: input.assignments,
    });
    return { errors, result, incomplete: result == null };
  }

  if (input.mode === 'points') {
    if (!input.pointsEarned.trim() || !input.pointsPossible.trim()) {
      return { errors, result: null, incomplete: true };
    }
    if (
      input.includeFinalExamPoints &&
      (!input.finalExamPointsEarned.trim() ||
        !input.finalExamPointsPossible.trim())
    ) {
      return { errors, result: null, incomplete: true };
    }
    const { earned, possible } = resolvePointsTotals(input);
    const result = buildFinalGradeResult({
      mode: input.mode,
      currentGrade: null,
      examWeight: null,
      examScore: null,
      targetGrade: null,
      pointsEarned: earned,
      pointsPossible: possible,
      showLetterGrade: input.showLetterGrade,
      assignments: input.assignments,
    });
    return { errors, result, incomplete: result == null };
  }

  // weighted — need at least one complete row
  const complete = input.assignments.filter(
    (a) => a.score.trim() && a.maximum.trim() && a.weight.trim(),
  );
  if (complete.length === 0) {
    return { errors, result: null, incomplete: true };
  }
  const result = buildFinalGradeResult({
    mode: input.mode,
    currentGrade: null,
    examWeight: null,
    examScore: null,
    targetGrade: null,
    pointsEarned: null,
    pointsPossible: null,
    showLetterGrade: input.showLetterGrade,
    assignments: input.assignments,
  });
  return { errors, result, incomplete: result == null };
}

export function applyFinalGradeEdit(
  input: FinalGradeInput,
  patch: Partial<FinalGradeInput>,
): FinalGradeInput {
  return { ...input, ...patch };
}

export function addAssignment(rows: AssignmentRow[]): AssignmentRow[] {
  if (rows.length >= MAX_ASSIGNMENTS) return rows;
  return [...rows, createAssignmentRow()];
}

export function removeAssignment(
  rows: AssignmentRow[],
  id: string,
): AssignmentRow[] {
  if (rows.length <= MIN_ASSIGNMENTS) return rows;
  return rows.filter((r) => r.id !== id);
}

export function updateAssignment(
  rows: AssignmentRow[],
  id: string,
  patch: Partial<AssignmentRow>,
): AssignmentRow[] {
  return rows.map((r) => (r.id === id ? { ...r, ...patch } : r));
}

export function clearAssignments(): AssignmentRow[] {
  return [createAssignmentRow()];
}
