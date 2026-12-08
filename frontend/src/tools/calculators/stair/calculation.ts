/**
 * Stair geometry — risers N, treads N−1, stringer, angle, optional opening.
 */

import {
  DISCLAIMER,
  IDEAL_RISER_MM,
  MODEL_NOTE,
  type HeadroomMode,
  type LengthUnit,
  type MountMode,
  type RiseMode,
  type RunMode,
  type StairPanel,
  type StairResult,
  type TreadMode,
} from './types';

export { DISCLAIMER, MODEL_NOTE, IDEAL_RISER_MM };

const LENGTH_TO_MM: Record<LengthUnit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
  ft: 304.8,
};

export function convertLengthToMillimeters(
  value: number,
  unit: LengthUnit,
): number {
  return value * LENGTH_TO_MM[unit];
}

export function convertMillimetersToSelectedUnit(
  mm: number,
  unit: LengthUnit,
): number {
  return mm / LENGTH_TO_MM[unit];
}

export function calculateRiserCountFromIdeal(totalRiseMm: number): number {
  if (!(totalRiseMm > 0)) {
    throw new Error('Total rise must be greater than zero.');
  }
  return Math.max(2, Math.round(totalRiseMm / IDEAL_RISER_MM));
}

export function calculateRiserCountFromFixedRise(
  totalRiseMm: number,
  targetRiseMm: number,
): number {
  if (!(totalRiseMm > 0)) {
    throw new Error('Total rise must be greater than zero.');
  }
  if (!(targetRiseMm > 0)) {
    throw new Error('Target riser height must be greater than zero.');
  }
  return Math.max(2, Math.ceil(totalRiseMm / targetRiseMm));
}

export function calculateIndividualRise(
  totalRiseMm: number,
  riserCount: number,
): number {
  if (!(riserCount >= 2) || !Number.isInteger(riserCount)) {
    throw new Error('Number of risers must be an integer ≥ 2.');
  }
  return totalRiseMm / riserCount;
}

/** Upper landing is the final walking surface → tread intervals = risers − 1. */
export function calculateTreadCount(riserCount: number): number {
  return riserCount - 1;
}

export function calculateIndividualRun(
  totalRunMm: number,
  treadCount: number,
): number {
  if (!(treadCount >= 1)) {
    throw new Error('Tread count must be at least 1.');
  }
  return totalRunMm / treadCount;
}

export function calculateTotalRunFromOneRun(
  oneRunMm: number,
  treadCount: number,
): number {
  return oneRunMm * treadCount;
}

export function calculateStringerLength(
  totalRiseMm: number,
  totalRunMm: number,
): number {
  return Math.sqrt(totalRiseMm * totalRiseMm + totalRunMm * totalRunMm);
}

export function calculateStairAngleDegrees(
  totalRiseMm: number,
  totalRunMm: number,
): number {
  if (!(totalRunMm > 0)) {
    throw new Error('Total run must be greater than zero.');
  }
  return (Math.atan(totalRiseMm / totalRunMm) * 180) / Math.PI;
}

/**
 * Approximate horizontal opening to clear headroom + floor thickness along the slope.
 * Not a building-code result.
 */
export function calculateStairOpening(
  headroomMm: number,
  floorThicknessMm: number,
  angleDegrees: number,
): number {
  if (!(headroomMm > 0) || !(floorThicknessMm > 0)) {
    throw new Error('Headroom and floor thickness must be greater than zero.');
  }
  const rad = (angleDegrees * Math.PI) / 180;
  const tan = Math.tan(rad);
  if (!(tan > 0)) {
    throw new Error('Unable to estimate opening for this stair angle.');
  }
  return (headroomMm + floorThicknessMm) / tan;
}

export function formatLength(mm: number, unit: LengthUnit, digits = 4): string {
  const v = convertMillimetersToSelectedUnit(mm, unit);
  if (!Number.isFinite(v)) return '—';
  const rounded = Number(v.toPrecision(digits));
  return `${rounded} ${unit}`;
}

export function formatStairAngle(degrees: number): string {
  return `${Number(degrees.toFixed(2))}°`;
}

export interface BasicStairArgs {
  runMode: RunMode;
  oneRunMm?: number;
  totalRunMm?: number;
  totalRiseMm: number;
  displayUnit: LengthUnit;
}

export function calculateBasicStair(args: BasicStairArgs): StairResult {
  const { totalRiseMm, displayUnit } = args;
  if (!(totalRiseMm > 0)) {
    throw new Error('Total rise must be greater than zero.');
  }

  const riserCount = calculateRiserCountFromIdeal(totalRiseMm);
  const treadCount = calculateTreadCount(riserCount);
  const individualRiseMm = calculateIndividualRise(totalRiseMm, riserCount);

  let totalRunMm: number;
  let individualRunMm: number;

  if (args.runMode === 'one-run') {
    if (args.oneRunMm == null || !(args.oneRunMm > 0)) {
      throw new Error('Run must be greater than zero.');
    }
    individualRunMm = args.oneRunMm;
    totalRunMm = calculateTotalRunFromOneRun(individualRunMm, treadCount);
  } else {
    if (args.totalRunMm == null || !(args.totalRunMm > 0)) {
      throw new Error('Total run must be greater than zero.');
    }
    totalRunMm = args.totalRunMm;
    individualRunMm = calculateIndividualRun(totalRunMm, treadCount);
  }

  const stringerLengthMm = calculateStringerLength(totalRiseMm, totalRunMm);
  const angleDegrees = calculateStairAngleDegrees(totalRiseMm, totalRunMm);

  for (const n of [
    individualRiseMm,
    individualRunMm,
    totalRunMm,
    stringerLengthMm,
    angleDegrees,
  ]) {
    if (!Number.isFinite(n)) {
      throw new Error('Calculation produced a non-finite result.');
    }
  }

  const formulaText = [
    `Ideal riser ≈ ${IDEAL_RISER_MM} mm → risers = round(totalRise / ideal) = ${riserCount}`,
    `Treads = risers − 1 = ${treadCount} (upper landing is final walking surface)`,
    `Individual rise = ${formatLength(totalRiseMm, displayUnit)} / ${riserCount} = ${formatLength(individualRiseMm, displayUnit)}`,
    `Individual run = ${formatLength(individualRunMm, displayUnit)}`,
    `Total run = ${formatLength(totalRunMm, displayUnit)}`,
    `Stringer = √(rise² + run²) = ${formatLength(stringerLengthMm, displayUnit)}`,
    `Angle = atan(rise/run) = ${formatStairAngle(angleDegrees)}`,
  ].join('\n');

  return {
    panel: 'basic',
    riserCount,
    treadCount,
    individualRiseMm,
    individualRunMm,
    totalRiseMm,
    totalRunMm,
    stringerLengthMm,
    angleDegrees,
    displayUnit,
    formulaText,
    summaryText: `${riserCount} risers · ${treadCount} treads · ${formatStairAngle(angleDegrees)} · stringer ${formatLength(stringerLengthMm, displayUnit)}`,
    assumptionsNote:
      'Basic mode picks riser count by rounding total rise to an ~178 mm (7″) comfortable rise. Tread count = risers − 1.',
  };
}

export interface ComprehensiveStairArgs {
  runMode: RunMode;
  oneRunMm?: number;
  totalRunMm?: number;
  totalRiseMm: number;
  riseMode: RiseMode;
  targetRiseMm?: number;
  fixedSteps?: number;
  treadMode: TreadMode;
  treadDepthMm?: number;
  headroomMode: HeadroomMode;
  headroomMm?: number;
  floorThicknessMm?: number;
  mountMode: MountMode;
  displayUnit: LengthUnit;
}

export function calculateComprehensiveStair(
  args: ComprehensiveStairArgs,
): StairResult {
  const { totalRiseMm, displayUnit } = args;
  if (!(totalRiseMm > 0)) {
    throw new Error('Total rise must be greater than zero.');
  }

  let riserCount: number;
  let targetRiseMm: number | null = null;

  if (args.riseMode === 'fixed-rise') {
    if (args.targetRiseMm == null || !(args.targetRiseMm > 0)) {
      throw new Error('Fixed rise must be greater than zero.');
    }
    targetRiseMm = args.targetRiseMm;
    riserCount = calculateRiserCountFromFixedRise(totalRiseMm, targetRiseMm);
  } else {
    if (
      args.fixedSteps == null ||
      !Number.isInteger(args.fixedSteps) ||
      args.fixedSteps < 2
    ) {
      throw new Error('Number of steps must be a whole number ≥ 2.');
    }
    riserCount = args.fixedSteps;
  }

  const treadCount = calculateTreadCount(riserCount);
  const individualRiseMm = calculateIndividualRise(totalRiseMm, riserCount);

  let totalRunMm: number;
  let individualRunMm: number;
  let treadDepthMm: number | null = null;

  if (args.treadMode === 'has-tread') {
    if (args.treadDepthMm == null || !(args.treadDepthMm > 0)) {
      throw new Error('Tread depth must be greater than zero.');
    }
    treadDepthMm = args.treadDepthMm;
    individualRunMm = treadDepthMm;
    totalRunMm = calculateTotalRunFromOneRun(individualRunMm, treadCount);
  } else if (args.runMode === 'one-run') {
    if (args.oneRunMm == null || !(args.oneRunMm > 0)) {
      throw new Error('Run must be greater than zero.');
    }
    individualRunMm = args.oneRunMm;
    totalRunMm = calculateTotalRunFromOneRun(individualRunMm, treadCount);
  } else {
    if (args.totalRunMm == null || !(args.totalRunMm > 0)) {
      throw new Error('Total run must be greater than zero.');
    }
    totalRunMm = args.totalRunMm;
    individualRunMm = calculateIndividualRun(totalRunMm, treadCount);
  }

  const stringerLengthMm = calculateStringerLength(totalRiseMm, totalRunMm);
  const angleDegrees = calculateStairAngleDegrees(totalRiseMm, totalRunMm);

  let headroomMm: number | null = null;
  let floorThicknessMm: number | null = null;
  let estimatedOpeningMm: number | null = null;

  if (args.headroomMode === 'restricted') {
    if (args.headroomMm == null || !(args.headroomMm > 0)) {
      throw new Error('Available headroom must be greater than zero.');
    }
    if (args.floorThicknessMm == null || !(args.floorThicknessMm > 0)) {
      throw new Error(
        'Floor thickness is required to estimate stair opening with headroom.',
      );
    }
    headroomMm = args.headroomMm;
    floorThicknessMm = args.floorThicknessMm;
    estimatedOpeningMm = calculateStairOpening(
      headroomMm,
      floorThicknessMm,
      angleDegrees,
    );
  }

  const formulaText = [
    args.riseMode === 'fixed-rise'
      ? `Risers = ceil(totalRise / targetRise) = ${riserCount}`
      : `Fixed steps (risers) = ${riserCount}`,
    `Actual rise = ${formatLength(individualRiseMm, displayUnit)}`,
    `Treads = ${treadCount}`,
    `Run per tread = ${formatLength(individualRunMm, displayUnit)}`,
    `Total run = ${formatLength(totalRunMm, displayUnit)}`,
    `Stringer = ${formatLength(stringerLengthMm, displayUnit)}`,
    `Angle = ${formatStairAngle(angleDegrees)}`,
    `Mount = ${args.mountMode}`,
    estimatedOpeningMm != null
      ? `Approx. opening ≈ (headroom + floor) / tan(angle) = ${formatLength(estimatedOpeningMm, displayUnit)}`
      : 'Headroom opening: not calculated',
  ].join('\n');

  return {
    panel: 'comprehensive',
    riserCount,
    treadCount,
    individualRiseMm,
    individualRunMm,
    totalRiseMm,
    totalRunMm,
    stringerLengthMm,
    angleDegrees,
    riseMode: args.riseMode,
    targetRiseMm,
    treadMode: args.treadMode,
    treadDepthMm,
    headroomMode: args.headroomMode,
    headroomMm,
    floorThicknessMm,
    estimatedOpeningMm,
    mountMode: args.mountMode,
    displayUnit,
    formulaText,
    summaryText: `${riserCount} risers · ${formatStairAngle(angleDegrees)} · ${args.mountMode} mount · stringer ${formatLength(stringerLengthMm, displayUnit)}`,
    assumptionsNote:
      'Comprehensive: tread count = risers − 1. Headroom opening is a geometric estimate only—not a code check.',
  };
}

export function formatResultSummary(
  result: StairResult,
  pageUrl: string,
): string {
  return [
    `Stair Calculator (${result.panel})`,
    result.assumptionsNote,
    result.formulaText,
    pageUrl,
  ].join('\n');
}

export function panelLabel(panel: StairPanel): string {
  return panel === 'basic' ? 'Basic Version' : 'Comprehensive Version';
}
