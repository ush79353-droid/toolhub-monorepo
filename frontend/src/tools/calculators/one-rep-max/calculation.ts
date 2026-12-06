/**
 * One-repetition maximum (1RM) estimators.
 *
 * Unspecified lift — Epley (1985):
 *   1RM = w × (1 + r / 30)
 *
 * Squat / bench / deadlift — NSCA exercise-specific coefficients for 1–10
 * reps (multiply load by coefficient). Published NSCA tables as commonly
 * reproduced (e.g. WeighTrainer / Omni one-rep-max article). Educational
 * estimate only — not a prescription to attempt a maximal lift.
 */

import type {
  DisplayMode,
  LiftKind,
  OneRepMaxInput,
  OneRepMaxResult,
  RepMaxRow,
  WeightUnit,
} from './types';

export const EPLEY_MAX_REPS = 12;
export const NSCA_MAX_REPS = 10;

/** NSCA coefficients: 1RM ≈ weight × coefficient[reps]. Index = reps. */
export const NSCA_COEFFICIENTS: Record<
  Exclude<LiftKind, 'notSpecified'>,
  readonly number[]
> = {
  // index 0 unused; reps 1..10
  squat: [
    0, 1.0, 1.0475, 1.13, 1.1575, 1.2, 1.242, 1.284, 1.326, 1.368, 1.41,
  ],
  bench: [
    0, 1.0, 1.035, 1.08, 1.115, 1.15, 1.18, 1.22, 1.255, 1.29, 1.325,
  ],
  deadlift: [
    0, 1.0, 1.065, 1.13, 1.147, 1.164, 1.181, 1.198, 1.22, 1.232, 1.24,
  ],
};

/** Common training % of 1RM for the percentages display table. */
export const PERCENT_BANDS = [
  100, 95, 90, 85, 80, 75, 70, 65, 60, 55, 50,
] as const;

export function epleyOneRm(weight: number, reps: number): number {
  if (reps === 1) return weight;
  return weight * (1 + reps / 30);
}

export function nscaOneRm(
  weight: number,
  reps: number,
  lift: Exclude<LiftKind, 'notSpecified'>,
): number {
  if (reps === 1) return weight;
  const coeff = NSCA_COEFFICIENTS[lift][reps];
  return weight * coeff;
}

export function estimateOneRm(
  weight: number,
  reps: number,
  lift: LiftKind,
): { oneRm: number; methodLabel: string } {
  if (lift === 'notSpecified') {
    return {
      oneRm: epleyOneRm(weight, reps),
      methodLabel: 'Epley formula (lift not specified)',
    };
  }
  return {
    oneRm: nscaOneRm(weight, reps, lift),
    methodLabel: `NSCA ${lift} coefficients`,
  };
}

/** Invert Epley: weight for r reps ≈ 1RM / (1 + r/30). */
export function epleyLoadForReps(oneRm: number, reps: number): number {
  if (reps === 1) return oneRm;
  return oneRm / (1 + reps / 30);
}

export function nscaLoadForReps(
  oneRm: number,
  reps: number,
  lift: Exclude<LiftKind, 'notSpecified'>,
): number {
  if (reps === 1) return oneRm;
  return oneRm / NSCA_COEFFICIENTS[lift][reps];
}

export function roundLoad(value: number): number {
  // Present to 1 decimal for kg/lb without inventing extra precision.
  return Math.round(value * 10) / 10;
}

function buildRepetitionRows(
  oneRm: number,
  lift: LiftKind,
  maxReps: number,
): RepMaxRow[] {
  const rows: RepMaxRow[] = [];
  for (let reps = 1; reps <= maxReps; reps += 1) {
    const load =
      lift === 'notSpecified'
        ? epleyLoadForReps(oneRm, reps)
        : nscaLoadForReps(oneRm, reps, lift);
    rows.push({
      reps,
      load: roundLoad(load),
      fractionOfOneRm: load / oneRm,
    });
  }
  return rows;
}

function buildPercentageRows(oneRm: number): RepMaxRow[] {
  return PERCENT_BANDS.map((pct) => {
    const load = oneRm * (pct / 100);
    return {
      reps: pct, // reuse field as percent label in percentages mode
      load: roundLoad(load),
      fractionOfOneRm: pct / 100,
    };
  });
}

export function buildResultTable(
  oneRm: number,
  lift: LiftKind,
  displayMode: DisplayMode,
): RepMaxRow[] {
  if (displayMode === 'percentages') {
    return buildPercentageRows(oneRm);
  }
  const maxReps = lift === 'notSpecified' ? EPLEY_MAX_REPS : NSCA_MAX_REPS;
  return buildRepetitionRows(oneRm, lift, maxReps);
}

export function calculateOneRepMax(
  input: OneRepMaxInput,
): OneRepMaxResult | null {
  const weight = Number(input.weight.trim());
  const reps = Number(input.reps.trim());
  if (!Number.isFinite(weight) || !Number.isFinite(reps)) return null;
  if (weight <= 0) return null;
  if (!Number.isInteger(reps) || reps < 1) return null;

  const maxReps =
    input.lift === 'notSpecified' ? EPLEY_MAX_REPS : NSCA_MAX_REPS;
  if (reps > maxReps) return null;

  const { oneRm, methodLabel } = estimateOneRm(weight, reps, input.lift);
  const unit: WeightUnit = input.unit;

  return {
    oneRm: roundLoad(oneRm),
    unit,
    methodLabel,
    rows: buildResultTable(oneRm, input.lift, input.displayMode),
    disclaimer:
      'Estimated 1RM for training planning only. Do not attempt a maximal lift without appropriate preparation, spotting, and coaching. Formulas are population averages and can mis-estimate individuals.',
  };
}
