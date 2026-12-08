import {
  buildTestGradeResult,
  parseNonNegativeNumber,
  updateGradeScale as updateScaleBands,
  validateGradeScale,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type LetterGrade,
  type TestGradeFieldErrors,
  type TestGradeInput,
  type TestGradeResult,
} from './types';

export function validateTestGradeInputs(
  input: TestGradeInput,
): TestGradeFieldErrors {
  const errors: TestGradeFieldErrors = {};

  const scaleErr = validateGradeScale(input.letterBands);
  if (scaleErr) errors.letterBands = scaleErr;

  if (input.total.trim()) {
    const total = parseNonNegativeNumber(input.total);
    if (total == null) {
      errors.total = 'Enter a non-negative number of points / questions.';
    } else if (!(total > 0)) {
      errors.total = 'Total points must be greater than zero.';
    }
  }

  if (input.wrong.trim()) {
    const wrong = parseNonNegativeNumber(input.wrong);
    if (wrong == null) {
      errors.wrong = 'Enter a non-negative number wrong.';
    }
  }

  const total = parseNonNegativeNumber(input.total);
  const wrong = parseNonNegativeNumber(input.wrong);
  if (
    input.total.trim() &&
    input.wrong.trim() &&
    total != null &&
    wrong != null &&
    total > 0 &&
    wrong > total
  ) {
    errors.wrong = 'Number wrong cannot exceed total points.';
  }

  return errors;
}

export function evaluateTestGrade(input: TestGradeInput): {
  errors: TestGradeFieldErrors;
  result: TestGradeResult | null;
  incomplete: boolean;
  correctDisplay: string;
  percentageDisplay: string;
} {
  const errors = validateTestGradeInputs(input);
  if (Object.keys(errors).length > 0) {
    return {
      errors,
      result: null,
      incomplete: true,
      correctDisplay: '',
      percentageDisplay: '',
    };
  }

  if (!input.total.trim() || !input.wrong.trim()) {
    return {
      errors,
      result: null,
      incomplete: true,
      correctDisplay: '',
      percentageDisplay: '',
    };
  }

  const total = parseNonNegativeNumber(input.total);
  const wrong = parseNonNegativeNumber(input.wrong);
  if (total == null || wrong == null || !(total > 0)) {
    return {
      errors: { form: 'Enter valid total and wrong counts.' },
      result: null,
      incomplete: true,
      correctDisplay: '',
      percentageDisplay: '',
    };
  }

  const result = buildTestGradeResult({
    total,
    wrong,
    letterBands: input.letterBands,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to calculate test grade.' },
      result: null,
      incomplete: false,
      correctDisplay: '',
      percentageDisplay: '',
    };
  }

  return {
    errors: {},
    result,
    incomplete: false,
    correctDisplay: String(result.correct),
    percentageDisplay: result.percentageDisplay,
  };
}

export function applyTestGradeEdit(
  prev: TestGradeInput,
  patch: Partial<TestGradeInput>,
): TestGradeInput {
  return { ...prev, ...patch };
}

export function updateGradeScale(
  input: TestGradeInput,
  letter: LetterGrade,
  minPercent: string,
): TestGradeInput {
  return {
    ...input,
    letterBands: updateScaleBands(input.letterBands, letter, minPercent),
  };
}

export function resetTestGradeCalculator(): TestGradeInput {
  return createDefaultInput();
}

export function clearTestGradeCalculator(): TestGradeInput {
  return createBlankInput();
}
