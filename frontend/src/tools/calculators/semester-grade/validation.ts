import {
  buildSemesterGradeResult,
  formatSemesterGrade,
  isValidGrade,
  isValidWeight,
  parseNumber,
  validateGradeWeights,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type SemesterGradeFieldErrors,
  type SemesterGradeInput,
  type SemesterGradeResult,
} from './types';

export function validateSemesterGradeInputs(
  input: SemesterGradeInput,
): SemesterGradeFieldErrors {
  const errors: SemesterGradeFieldErrors = {};

  const checkGrade = (raw: string, key: keyof SemesterGradeFieldErrors) => {
    if (!raw.trim()) return;
    const n = parseNumber(raw);
    if (n == null || !isValidGrade(n)) {
      errors[key] = 'Enter a grade between 0 and 100.';
    }
  };

  const checkWeight = (raw: string, key: keyof SemesterGradeFieldErrors) => {
    if (!raw.trim()) return;
    const n = parseNumber(raw);
    if (n == null || !isValidWeight(n)) {
      errors[key] = 'Enter a weight between 0 and 100.';
    }
  };

  checkGrade(input.q1Grade, 'q1Grade');
  checkGrade(input.q2Grade, 'q2Grade');
  checkWeight(input.q1Weight, 'q1Weight');
  checkWeight(input.q2Weight, 'q2Weight');
  checkWeight(input.finalWeight, 'finalWeight');

  if (input.mode === 'semester') {
    checkGrade(input.finalGrade, 'finalGrade');
  } else {
    checkGrade(input.desiredSemester, 'desiredSemester');
    const fw = parseNumber(input.finalWeight);
    if (input.finalWeight.trim() && fw != null && !(fw > 0)) {
      errors.finalWeight =
        'Final exam weight must be greater than 0 to solve for a required score.';
    }
  }

  const w1 = parseNumber(input.q1Weight);
  const w2 = parseNumber(input.q2Weight);
  const w3 = parseNumber(input.finalWeight);
  if (
    input.q1Weight.trim() &&
    input.q2Weight.trim() &&
    input.finalWeight.trim() &&
    w1 != null &&
    w2 != null &&
    w3 != null &&
    isValidWeight(w1) &&
    isValidWeight(w2) &&
    isValidWeight(w3)
  ) {
    const weights = validateGradeWeights(w1, w2, w3);
    if (!weights.ok) {
      errors.form =
        weights.error ??
        `Weights must total 100% (currently ${formatSemesterGrade(weights.total)}%).`;
    }
  }

  return errors;
}

export function evaluateSemesterGrade(input: SemesterGradeInput): {
  errors: SemesterGradeFieldErrors;
  result: SemesterGradeResult | null;
  incomplete: boolean;
} {
  const errors = validateSemesterGradeInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const q1 = parseNumber(input.q1Grade);
  const w1 = parseNumber(input.q1Weight);
  const q2 = parseNumber(input.q2Grade);
  const w2 = parseNumber(input.q2Weight);
  const w3 = parseNumber(input.finalWeight);

  if (input.mode === 'semester') {
    const finalExam = parseNumber(input.finalGrade);
    if (
      q1 == null ||
      w1 == null ||
      q2 == null ||
      w2 == null ||
      w3 == null ||
      finalExam == null ||
      !input.q1Grade.trim() ||
      !input.q2Grade.trim() ||
      !input.finalGrade.trim() ||
      !input.q1Weight.trim() ||
      !input.q2Weight.trim() ||
      !input.finalWeight.trim()
    ) {
      return { errors, result: null, incomplete: true };
    }

    const result = buildSemesterGradeResult({
      mode: 'semester',
      q1,
      w1,
      q2,
      w2,
      w3,
      finalExam,
      desired: null,
    });
    if (!result) {
      return {
        errors: { form: 'Unable to calculate semester grade.' },
        result: null,
        incomplete: false,
      };
    }
    return { errors: {}, result, incomplete: false };
  }

  const desired = parseNumber(input.desiredSemester);
  if (
    q1 == null ||
    w1 == null ||
    q2 == null ||
    w2 == null ||
    w3 == null ||
    desired == null ||
    !input.q1Grade.trim() ||
    !input.q2Grade.trim() ||
    !input.desiredSemester.trim() ||
    !input.q1Weight.trim() ||
    !input.q2Weight.trim() ||
    !input.finalWeight.trim()
  ) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildSemesterGradeResult({
    mode: 'required-final',
    q1,
    w1,
    q2,
    w2,
    w3,
    finalExam: null,
    desired,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to estimate the required final exam grade.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function applySemesterGradeEdit(
  prev: SemesterGradeInput,
  patch: Partial<SemesterGradeInput>,
): SemesterGradeInput {
  return { ...prev, ...patch };
}

export function resetSemesterCalculator(): SemesterGradeInput {
  return createDefaultInput();
}

export function clearSemesterCalculator(
  mode: SemesterGradeInput['mode'] = 'semester',
): SemesterGradeInput {
  return createBlankInput(mode);
}
