/**
 * Spiral staircase geometry (Omni Spiral Staircase Calculator).
 *
 * steps = ceil(totalRise / maxRiser)
 * actualRiser = totalRise / steps
 * treads = steps − 1
 * treadAngle = rotation / treads
 * treadLength = (outside − inside) / 2
 * innerArc = treadAngleRad × inside/2
 * outerArc = treadAngleRad × outside/2
 * treadDepthCheck = treadAngleRad × (2/3) × outside/2  (walk line)
 * handrail = √(outerArc² + actualRiser²) × steps
 * innerStringer = √(innerArc² + actualRiser²) × steps
 * stairAngle = atan(actualRiser / arc)
 * headroom = actualRiser × floor(360° / treadAngle)
 */

import type { SpiralStaircaseResult } from './types';

export const SOURCE_NOTE =
  'Omni Spiral Staircase: ceil rise/max riser; arcs at θ·r; walk-line 2/3 R; helix lengths × steps.';

export const DISCLAIMER =
  'Educational layout aid. Not a building-code or structural design approval.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateSpiralStaircase(input: {
  insideDiameterCm: number;
  outsideDiameterCm: number;
  rotationDeg: number;
  totalRiseCm: number;
  maxRiserCm: number;
}): SpiralStaircaseResult {
  const {
    insideDiameterCm,
    outsideDiameterCm,
    rotationDeg,
    totalRiseCm,
    maxRiserCm,
  } = input;

  if (!(insideDiameterCm > 0)) {
    throw new Error('Inside diameter must be positive');
  }
  if (!(outsideDiameterCm > insideDiameterCm)) {
    throw new Error('Outside diameter must be greater than inside diameter');
  }
  if (!(rotationDeg > 0)) {
    throw new Error('Angle of rotation must be positive');
  }
  if (!(totalRiseCm > 0)) {
    throw new Error('Total rise must be positive');
  }
  if (!(maxRiserCm > 0)) {
    throw new Error('Maximum riser rise must be positive');
  }

  const steps = Math.ceil(totalRiseCm / maxRiserCm);
  if (steps < 2) {
    throw new Error('Need at least 2 steps for a spiral staircase');
  }

  const actualRiserCm = totalRiseCm / steps;
  const treads = steps - 1;
  const treadAngleDeg = rotationDeg / treads;
  const treadAngleRad = (treadAngleDeg * Math.PI) / 180;

  const treadLengthCm = (outsideDiameterCm - insideDiameterCm) / 2;
  const innerRadiusCm = insideDiameterCm / 2;
  const outerRadiusCm = outsideDiameterCm / 2;
  const innerArcCm = treadAngleRad * innerRadiusCm;
  const outerArcCm = treadAngleRad * outerRadiusCm;
  // Walk-line tread depth at 2/3 of the outside radius (Omni / common practice).
  const treadDepthCheckCm = treadAngleRad * ((2 / 3) * outerRadiusCm);

  const handrailLengthCm =
    Math.sqrt(outerArcCm ** 2 + actualRiserCm ** 2) * steps;
  const innerStringerLengthCm =
    Math.sqrt(innerArcCm ** 2 + actualRiserCm ** 2) * steps;

  const outerStairAngleDeg =
    (Math.atan(actualRiserCm / outerArcCm) * 180) / Math.PI;
  const innerStairAngleDeg =
    innerArcCm > 0
      ? (Math.atan(actualRiserCm / innerArcCm) * 180) / Math.PI
      : 90;

  const treadsPerFullTurn = Math.floor(360 / treadAngleDeg);
  const headroomClearanceCm = actualRiserCm * treadsPerFullTurn;

  return {
    steps,
    treads,
    actualRiserCm: round(actualRiserCm, 4),
    treadAngleDeg: round(treadAngleDeg, 4),
    treadLengthCm: round(treadLengthCm, 4),
    innerArcCm: round(innerArcCm, 4),
    outerArcCm: round(outerArcCm, 4),
    treadDepthCheckCm: round(treadDepthCheckCm, 4),
    handrailLengthCm: round(handrailLengthCm, 4),
    innerStringerLengthCm: round(innerStringerLengthCm, 4),
    innerStairAngleDeg: round(innerStairAngleDeg, 4),
    outerStairAngleDeg: round(outerStairAngleDeg, 4),
    headroomClearanceCm: round(headroomClearanceCm, 4),
    interpretation: `${steps} steps · ${treads} treads · riser ${round(actualRiserCm, 2)} cm · tread angle ${round(treadAngleDeg, 2)}°.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
