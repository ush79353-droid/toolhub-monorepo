import {
  buildGradeResult,
  calculatePercentage,
  isLetterGrade,
  parseGradePointMap,
  parseNumber,
  validateGradingScale,
} from './calculation';
import {
  MAX_ASSESSMENTS,
  MAX_NAME_LEN,
  MIN_ASSESSMENTS,
  createAssessmentRow,
  type AssessmentRow,
  type GradeFieldErrors,
  type GradeInput,
  type GradeResult,
} from './types';

export function validateGradeInputs(input: GradeInput): GradeFieldErrors {
  const errors: GradeFieldErrors = {};

  const scaleErr = validateGradingScale(input.letterBands);
  if (scaleErr) errors.letterBands = scaleErr;
  if (!parseGradePointMap(input.gradePoints)) {
    errors.gradePoints =
      'Grade-point map needs every letter once with non-negative points.';
  }

  if (input.mode === 'percentage' || input.mode === 'points') {
    if (input.obtained.trim()) {
      const n = parseNumber(input.obtained);
      if (n == null || n < 0) errors.obtained = 'Enter obtained marks ≥ 0.';
    }
    if (input.possible.trim()) {
      const n = parseNumber(input.possible);
      if (n == null || !(n > 0)) {
        errors.possible = 'Enter total marks greater than 0.';
      }
    }
    if (
      input.obtained.trim() &&
      input.possible.trim() &&
      !errors.obtained &&
      !errors.possible &&
      !input.allowBonus
    ) {
      const o = parseNumber(input.obtained);
      const p = parseNumber(input.possible);
      if (o != null && p != null && o > p) {
        errors.obtained =
          'Obtained exceeds possible (enable bonus points to allow).';
      }
    }
  }

  if (input.mode === 'letter' || input.mode === 'grade-points') {
    if (
      (input.mode === 'letter' || !input.useLetterForPoints) &&
      input.percentInput.trim()
    ) {
      const n = parseNumber(input.percentInput);
      if (n == null || n < 0 || n > 100) {
        errors.percentInput = 'Enter a percentage between 0 and 100.';
      }
    }
    if (input.mode === 'grade-points' && input.useLetterForPoints) {
      if (
        input.letterInput.trim() &&
        !isLetterGrade(input.letterInput.trim())
      ) {
        errors.letterInput = 'Select a valid letter grade.';
      }
    }
  }

  if (input.mode === 'target') {
    if (input.currentGrade.trim()) {
      const n = parseNumber(input.currentGrade);
      if (n == null || n < 0) errors.currentGrade = 'Enter current grade ≥ 0.';
    }
    if (input.completedWeight.trim()) {
      const n = parseNumber(input.completedWeight);
      if (n == null || n < 0) {
        errors.completedWeight = 'Enter completed weight ≥ 0.';
      }
    }
    if (input.targetGrade.trim()) {
      const n = parseNumber(input.targetGrade);
      if (n == null || n < 0) errors.targetGrade = 'Enter target grade ≥ 0.';
    }
    if (input.remainingWeight.trim()) {
      const n = parseNumber(input.remainingWeight);
      if (n == null || !(n > 0)) {
        errors.remainingWeight = 'Remaining weight must be greater than 0.';
      }
    }
  }

  if (input.mode === 'weighted') {
    const assessmentErrors: NonNullable<GradeFieldErrors['assessments']> = {};
    for (const a of input.assessments) {
      const empty =
        !a.name.trim() &&
        !a.obtained.trim() &&
        !a.possible.trim() &&
        !a.weight.trim();
      if (empty) continue;
      const row: {
        name?: string;
        obtained?: string;
        possible?: string;
        weight?: string;
      } = {};
      if (a.name.trim().length > MAX_NAME_LEN) {
        row.name = `Name must be ≤ ${MAX_NAME_LEN} characters.`;
      }
      if (a.obtained.trim()) {
        const n = parseNumber(a.obtained);
        if (n == null || n < 0) row.obtained = 'Enter score ≥ 0.';
      } else if (a.possible.trim() || a.weight.trim()) {
        row.obtained = 'Enter obtained marks.';
      }
      if (a.possible.trim()) {
        const n = parseNumber(a.possible);
        if (n == null || !(n > 0)) row.possible = 'Possible must be > 0.';
      } else if (a.obtained.trim() || a.weight.trim()) {
        row.possible = 'Enter possible marks.';
      }
      if (a.weight.trim()) {
        const n = parseNumber(a.weight);
        if (n == null || n < 0) row.weight = 'Weight must be ≥ 0.';
      } else if (a.obtained.trim() || a.possible.trim()) {
        row.weight = 'Enter weight %.';
      }
      if (
        a.obtained.trim() &&
        a.possible.trim() &&
        !row.obtained &&
        !row.possible &&
        !input.allowBonus
      ) {
        const o = parseNumber(a.obtained);
        const p = parseNumber(a.possible);
        if (o != null && p != null && o > p) {
          row.obtained = 'Score exceeds possible (bonus not enabled).';
        }
      }
      if (Object.keys(row).length > 0) assessmentErrors[a.id] = row;
    }
    if (Object.keys(assessmentErrors).length > 0) {
      errors.assessments = assessmentErrors;
    }
  }

  return errors;
}

export function evaluateGrade(input: GradeInput): {
  errors: GradeFieldErrors;
  result: GradeResult | null;
  incomplete: boolean;
} {
  const errors = validateGradeInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  if (input.mode === 'percentage' || input.mode === 'points') {
    if (!input.obtained.trim() || !input.possible.trim()) {
      return { errors, result: null, incomplete: true };
    }
    const obtained = parseNumber(input.obtained);
    const possible = parseNumber(input.possible);
    if (
      obtained == null ||
      possible == null ||
      calculatePercentage(obtained, possible) == null
    ) {
      return { errors, result: null, incomplete: true };
    }
    const result = buildGradeResult({
      mode: input.mode,
      obtained,
      possible,
      percentInput: null,
      letterInput: input.letterInput,
      useLetterForPoints: input.useLetterForPoints,
      allowBonus: input.allowBonus,
      assessments: input.assessments,
      letterBands: input.letterBands,
      gradePoints: input.gradePoints,
      currentGrade: null,
      completedWeight: null,
      targetGrade: null,
      remainingWeight: null,
    });
    return { errors, result, incomplete: result == null };
  }

  if (input.mode === 'weighted') {
    const hasValid = input.assessments.some(
      (a) =>
        parseNumber(a.obtained) != null &&
        parseNumber(a.possible) != null &&
        parseNumber(a.weight) != null,
    );
    if (!hasValid) return { errors, result: null, incomplete: true };
    const result = buildGradeResult({
      mode: input.mode,
      obtained: null,
      possible: null,
      percentInput: null,
      letterInput: input.letterInput,
      useLetterForPoints: input.useLetterForPoints,
      allowBonus: input.allowBonus,
      assessments: input.assessments,
      letterBands: input.letterBands,
      gradePoints: input.gradePoints,
      currentGrade: null,
      completedWeight: null,
      targetGrade: null,
      remainingWeight: null,
    });
    return { errors, result, incomplete: result == null };
  }

  if (input.mode === 'letter') {
    if (!input.percentInput.trim()) {
      return { errors, result: null, incomplete: true };
    }
    const percentInput = parseNumber(input.percentInput);
    const result = buildGradeResult({
      mode: input.mode,
      obtained: null,
      possible: null,
      percentInput,
      letterInput: input.letterInput,
      useLetterForPoints: false,
      allowBonus: input.allowBonus,
      assessments: input.assessments,
      letterBands: input.letterBands,
      gradePoints: input.gradePoints,
      currentGrade: null,
      completedWeight: null,
      targetGrade: null,
      remainingWeight: null,
    });
    return { errors, result, incomplete: result == null };
  }

  if (input.mode === 'grade-points') {
    if (input.useLetterForPoints) {
      if (!input.letterInput.trim()) {
        return { errors, result: null, incomplete: true };
      }
    } else if (!input.percentInput.trim()) {
      return { errors, result: null, incomplete: true };
    }
    const result = buildGradeResult({
      mode: input.mode,
      obtained: null,
      possible: null,
      percentInput: input.percentInput.trim()
        ? parseNumber(input.percentInput)
        : null,
      letterInput: input.letterInput,
      useLetterForPoints: input.useLetterForPoints,
      allowBonus: input.allowBonus,
      assessments: input.assessments,
      letterBands: input.letterBands,
      gradePoints: input.gradePoints,
      currentGrade: null,
      completedWeight: null,
      targetGrade: null,
      remainingWeight: null,
    });
    return { errors, result, incomplete: result == null };
  }

  // target
  if (
    !input.currentGrade.trim() ||
    !input.completedWeight.trim() ||
    !input.targetGrade.trim() ||
    !input.remainingWeight.trim()
  ) {
    return { errors, result: null, incomplete: true };
  }
  const result = buildGradeResult({
    mode: input.mode,
    obtained: null,
    possible: null,
    percentInput: null,
    letterInput: input.letterInput,
    useLetterForPoints: input.useLetterForPoints,
    allowBonus: input.allowBonus,
    assessments: input.assessments,
    letterBands: input.letterBands,
    gradePoints: input.gradePoints,
    currentGrade: parseNumber(input.currentGrade),
    completedWeight: parseNumber(input.completedWeight),
    targetGrade: parseNumber(input.targetGrade),
    remainingWeight: parseNumber(input.remainingWeight),
  });
  return { errors, result, incomplete: result == null };
}

export function applyGradeEdit(
  prev: GradeInput,
  patch: Partial<GradeInput>,
): GradeInput {
  return { ...prev, ...patch };
}

export function updateAssessment(
  rows: AssessmentRow[],
  id: string,
  patch: Partial<AssessmentRow>,
): AssessmentRow[] {
  return rows.map((r) => (r.id === id ? { ...r, ...patch } : r));
}

export function addAssessment(rows: AssessmentRow[]): AssessmentRow[] {
  if (rows.length >= MAX_ASSESSMENTS) return rows;
  return [...rows, createAssessmentRow()];
}

export function removeAssessment(
  rows: AssessmentRow[],
  id: string,
): AssessmentRow[] {
  if (rows.length <= MIN_ASSESSMENTS) return rows;
  return rows.filter((r) => r.id !== id);
}
