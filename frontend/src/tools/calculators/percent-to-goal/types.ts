/**
 * Percent to Goal Calculator — progress / goal × 100.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODEL_NOTE =
  'Percent to goal = (progress ÷ goal) × 100. Progress above the goal may exceed 100%.';

export const DISCLAIMER =
  'Goal must be greater than zero. Remaining amount can be negative when the goal is exceeded.';

export interface PercentToGoalInput {
  progress: string;
  goal: string;
  precision: DecimalPrecision;
}

export type GoalStatus = 'empty' | 'in-progress' | 'complete' | 'exceeded';

export interface PercentToGoalResult {
  percentToGoal: number;
  remainingAmount: number;
  remainingPercentage: number;
  status: GoalStatus;
  /** Visual bar fill 0–100 (capped). */
  barPercent: number;
  formattedPrimary: string;
  formattedRemaining: string;
  formattedRemainingPct: string;
  progress: number;
  goal: number;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type PercentToGoalFieldErrors = {
  form?: string;
  progress?: string;
  goal?: string;
};

export function createDefaultInput(): PercentToGoalInput {
  return {
    progress: '8500',
    goal: '15500',
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankInput(): PercentToGoalInput {
  return {
    progress: '',
    goal: '',
    precision: DEFAULT_PRECISION,
  };
}
