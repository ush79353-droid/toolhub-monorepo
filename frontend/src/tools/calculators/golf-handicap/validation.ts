import {
  buildCourseHandicapResult,
  calculateHandicapIndex,
  parseNumber,
} from './calculation';
import {
  createBlankCourseInput,
  createBlankIndexInput,
  createEmptyRound,
  MAX_ROUNDS,
  type CourseFieldErrors,
  type CourseHandicapInput,
  type CourseHandicapResult,
  type GolfRoundInput,
  type HandicapIndexInput,
  type HandicapIndexResult,
  type IndexFieldErrors,
} from './types';

export function validateCourseInput(
  input: CourseHandicapInput,
): CourseFieldErrors {
  const errors: CourseFieldErrors = {};
  const hi = parseNumber(input.handicapIndex);
  const cr = parseNumber(input.courseRating);
  const slope = parseNumber(input.slopeRating);
  const par = parseNumber(input.par);

  if (hi == null || hi < 0 || hi > 54) {
    errors.handicapIndex = 'Enter a Handicap Index from 0 to 54.';
  }
  if (cr == null || cr < 50 || cr > 90) {
    errors.courseRating = 'Enter a plausible course rating (about 50–90).';
  }
  if (slope == null || slope < 55 || slope > 155) {
    errors.slopeRating = 'Enter a slope rating from 55 to 155.';
  }
  if (par == null || par < 27 || par > 80) {
    errors.par = 'Enter a valid course par.';
  }
  return errors;
}

export function evaluateCourseHandicap(input: CourseHandicapInput): {
  errors: CourseFieldErrors;
  result: CourseHandicapResult | null;
} {
  const errors = validateCourseInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }
  return {
    errors: {},
    result: buildCourseHandicapResult({
      handicapIndex: parseNumber(input.handicapIndex)!,
      courseRating: parseNumber(input.courseRating)!,
      slopeRating: parseNumber(input.slopeRating)!,
      par: parseNumber(input.par)!,
    }),
  };
}

export function validateIndexInput(
  input: HandicapIndexInput,
): IndexFieldErrors {
  const errors: IndexFieldErrors = {};
  const hasContent = input.rounds.some(
    (r) =>
      r.courseRating.trim() ||
      r.slopeRating.trim() ||
      r.score18.trim() ||
      r.score9.trim(),
  );
  if (!hasContent) {
    errors.rounds = 'Enter at least one golf round.';
  }
  return errors;
}

export function evaluateHandicapIndex(input: HandicapIndexInput): {
  errors: IndexFieldErrors;
  result: HandicapIndexResult | null;
} {
  const errors = validateIndexInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }
  const result = calculateHandicapIndex(input.rounds);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate a Handicap Index.' },
      result: null,
    };
  }
  if (!Number.isFinite(result.handicapIndex)) {
    return { errors: { form: result.warnings.join(' ') || 'Need more scores.' }, result };
  }
  return { errors: {}, result };
}

export function addRound(input: HandicapIndexInput): HandicapIndexInput {
  if (input.rounds.length >= MAX_ROUNDS) return input;
  return { rounds: [...input.rounds, createEmptyRound()] };
}

export function removeRound(
  input: HandicapIndexInput,
  id: string,
): HandicapIndexInput {
  const rounds = input.rounds.filter((r) => r.id !== id);
  return { rounds: rounds.length ? rounds : [createEmptyRound()] };
}

export function updateRound(
  input: HandicapIndexInput,
  id: string,
  patch: Partial<GolfRoundInput>,
): HandicapIndexInput {
  return {
    rounds: input.rounds.map((r) => (r.id === id ? { ...r, ...patch } : r)),
  };
}

export function resetCourseCalculator(): CourseHandicapInput {
  return createBlankCourseInput();
}

export function resetIndexCalculator(): HandicapIndexInput {
  return createBlankIndexInput();
}
