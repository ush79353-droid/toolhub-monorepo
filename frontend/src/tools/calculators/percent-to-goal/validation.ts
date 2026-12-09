import { buildPercentToGoalResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PercentToGoalFieldErrors,
  type PercentToGoalInput,
  type PercentToGoalResult,
} from './types';

export function evaluatePercentToGoal(input: PercentToGoalInput): {
  errors: PercentToGoalFieldErrors;
  result: PercentToGoalResult | null;
  incomplete: boolean;
} {
  const errors: PercentToGoalFieldErrors = {};
  const pRaw = input.progress;
  const gRaw = input.goal;
  const progress = parseNumber(pRaw);
  const goal = parseNumber(gRaw);

  if (!pRaw.trim()) {
    // leave empty until both considered — incomplete path
  } else if (progress == null) {
    errors.progress = 'Please enter your current progress.';
  } else if (progress < 0) {
    errors.progress = 'Progress cannot be negative.';
  }

  if (!gRaw.trim()) {
    // incomplete
  } else if (goal == null) {
    errors.goal = 'Please enter your goal.';
  } else if (goal < 0) {
    errors.goal = 'Goal cannot be negative.';
  } else if (goal === 0) {
    errors.goal =
      'Goal must be greater than zero to calculate the percentage.';
  }

  const filled = Boolean(pRaw.trim() && gRaw.trim());
  if (errors.progress || errors.goal) {
    return { errors, result: null, incomplete: !filled };
  }

  if (!filled) {
    const soft: PercentToGoalFieldErrors = {};
    if (!pRaw.trim() && gRaw.trim()) {
      soft.progress = 'Please enter your current progress.';
    }
    if (!gRaw.trim() && pRaw.trim()) {
      soft.goal = 'Please enter your goal.';
    }
    return { errors: soft, result: null, incomplete: true };
  }
  if (progress == null || goal == null) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildPercentToGoalResult({
    progress,
    goal,
    precision: input.precision,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these values.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function resetPercentToGoalCalculator(): PercentToGoalInput {
  return createDefaultInput();
}

export function clearPercentToGoalCalculator(): PercentToGoalInput {
  return createBlankInput();
}
