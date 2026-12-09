/**
 * Percent to Goal — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalPrecision,
  type GoalStatus,
  type PercentToGoalResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatFixed(
  value: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** precision;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  const normalized = Object.is(rounded, -0) ? 0 : rounded;
  return normalized.toFixed(precision);
}

/** (progress / goal) × 100. Null if goal ≤ 0. */
export function calculatePercentToGoal(
  progress: number,
  goal: number,
): number | null {
  if (!Number.isFinite(progress) || !Number.isFinite(goal) || !(goal > 0)) {
    return null;
  }
  const v = (progress / goal) * 100;
  return Number.isFinite(v) ? v : null;
}

export function calculateRemainingAmount(
  progress: number,
  goal: number,
): number | null {
  if (!Number.isFinite(progress) || !Number.isFinite(goal)) return null;
  const v = goal - progress;
  return Number.isFinite(v) ? v : null;
}

export function calculateRemainingPercentage(
  percentToGoal: number,
): number | null {
  if (!Number.isFinite(percentToGoal)) return null;
  const v = 100 - percentToGoal;
  return Number.isFinite(v) ? v : null;
}

function statusFrom(progress: number, goal: number, pct: number): GoalStatus {
  if (progress === 0) return 'empty';
  if (pct > 100) return 'exceeded';
  if (pct === 100 || progress === goal) return 'complete';
  return 'in-progress';
}

export function buildPercentToGoalResult(args: {
  progress: number;
  goal: number;
  precision: DecimalPrecision;
}): PercentToGoalResult | null {
  const { progress, goal, precision } = args;
  const f = (n: number) => formatFixed(n, precision);

  const percent = calculatePercentToGoal(progress, goal);
  const remaining = calculateRemainingAmount(progress, goal);
  if (percent == null || remaining == null) return null;
  const remainingPct = calculateRemainingPercentage(percent);
  if (remainingPct == null) return null;

  const status = statusFrom(progress, goal, percent);
  const barPercent = Math.min(100, Math.max(0, percent));

  return {
    percentToGoal: percent,
    remainingAmount: remaining,
    remainingPercentage: remainingPct,
    status,
    barPercent,
    formattedPrimary: f(percent),
    formattedRemaining: f(remaining),
    formattedRemainingPct: f(remainingPct),
    progress,
    goal,
    secondaryLines: [
      `Progress: ${f(progress)}`,
      `Goal: ${f(goal)}`,
      `Percent achieved: ${f(percent)}%`,
      `Remaining amount: ${f(remaining)}`,
      `Remaining percentage: ${f(remainingPct)}%`,
    ],
    steps: [
      `Step 1: Progress = ${f(progress)}`,
      `Step 2: Goal = ${f(goal)}`,
      `Step 3: Divide. ${f(progress)} / ${f(goal)} = ${f(progress / goal)}`,
      `Step 4: Multiply by 100. ${f(progress / goal)} × 100 = ${f(percent)}%`,
      `Step 5: Remaining = ${f(goal)} − ${f(progress)} = ${f(remaining)}`,
    ],
    explanation:
      status === 'exceeded'
        ? `Goal exceeded — ${f(percent)}% of ${f(goal)} (progress ${f(progress)})`
        : status === 'complete'
          ? `Goal reached — 100% of ${f(goal)}`
          : status === 'empty'
            ? `No progress yet toward ${f(goal)}`
            : `${f(percent)}% of the way to ${f(goal)}`,
  };
}

export function formatResultSummary(
  result: PercentToGoalResult,
  pageUrl: string,
): string {
  return [
    `${result.formattedPrimary}%`,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
