/**
 * Desk Height Calculator — pure engine (ADR-018).
 *
 * Estimation model (Omega Desk Height v1) — transparent stature-ratio heuristics
 * for adult workstation starting points, inspired by commonly cited office
 * anthropometry summaries (e.g. popliteal / elbow / eye height as fractions of
 * stature). These are NOT an official ISO/OSHA/ANSI formula and are not medical advice.
 *
 * Ratios of stature H (cm), used only when a direct measurement is absent:
 *   chair seat (popliteal heuristic) ≈ 0.25 × H
 *   sitting elbow above floor       ≈ 0.42 × H
 *   standing elbow above floor      ≈ 0.63 × H
 *   sitting eye above floor         ≈ 0.70 × H
 *   standing eye above floor        ≈ 0.936 × H
 *
 * Desk / keyboard surface ≈ elbowFloor − keyboardThickness
 * Monitor top ≈ eyeFloor (or slightly below); shown as a short range.
 *
 * Measured elbow / eye / lower-leg / seat values override estimates.
 */

import type {
  DeskFitResult,
  DeskHeightInput,
  DeskHeightResult,
  DeskPosition,
  DeskType,
  HeightRangeCm,
  HeightUnitMode,
} from './types';

export const CM_PER_IN = 2.54;
export const IN_PER_FT = 12;

/** Stature-ratio heuristics (documentation — not a certified standard). */
export const RATIO_CHAIR = 0.25;
export const RATIO_SIT_ELBOW = 0.42;
export const RATIO_STAND_ELBOW = 0.63;
export const RATIO_SIT_EYE = 0.7;
export const RATIO_STAND_EYE = 0.936;

export const MIN_STATURE_CM = 90;
export const MAX_STATURE_CM = 230;

export const MODEL_NOTE =
  'Starting estimates from stature-ratio heuristics (Omega Desk Height v1). Measured elbow/eye/leg values override estimates. Fine-tune for comfort — not an official ergonomic standard or medical advice.';

export function cmToInches(cm: number): number {
  return cm / CM_PER_IN;
}

export function inchesToCm(inches: number): number {
  return inches * CM_PER_IN;
}

export function feetInchesToCm(feet: number, inches: number): number {
  return inchesToCm(feet * IN_PER_FT + inches);
}

export function cmToFeetInches(cm: number): { feet: number; inches: number } {
  const totalIn = cmToInches(cm);
  let feet = Math.floor(totalIn / IN_PER_FT);
  let inches = totalIn - feet * IN_PER_FT;
  if (inches >= IN_PER_FT - 1e-9) {
    feet += 1;
    inches = 0;
  }
  return { feet, inches };
}

export function roundCm(cm: number, digits = 1): number {
  const f = 10 ** digits;
  return Math.round(cm * f) / f;
}

export function formatCm(cm: number, digits = 1): string {
  return `${roundCm(cm, digits)} cm`;
}

export function formatLengthDisplay(cm: number, mode: HeightUnitMode): string {
  if (mode === 'cm') return formatCm(cm, 1);
  const { feet, inches } = cmToFeetInches(cm);
  return `${feet} ft ${roundCm(inches, 1)} in (${formatCm(cm, 1)})`;
}

export function formatRange(
  range: HeightRangeCm,
  mode: HeightUnitMode
): string {
  return `${formatLengthDisplay(range.low, mode)} – ${formatLengthDisplay(range.high, mode)} (mid ${formatLengthDisplay(range.mid, mode)}; ${range.source})`;
}

export function rangeAround(
  mid: number,
  statureCm: number,
  source: HeightRangeCm['source']
): HeightRangeCm {
  const half = Math.max(2.5, 0.015 * statureCm);
  return {
    mid: roundCm(mid, 1),
    low: roundCm(mid - half, 1),
    high: roundCm(mid + half, 1),
    source,
  };
}

export function estimateElbowFloor(
  statureCm: number,
  position: DeskPosition
): number {
  return (
    statureCm *
    (position === 'sitting' ? RATIO_SIT_ELBOW : RATIO_STAND_ELBOW)
  );
}

export function estimateEyeFloor(
  statureCm: number,
  position: DeskPosition
): number {
  return (
    statureCm * (position === 'sitting' ? RATIO_SIT_EYE : RATIO_STAND_EYE)
  );
}

export function estimateChairSeat(statureCm: number): number {
  return statureCm * RATIO_CHAIR;
}

export function deskFromElbow(
  elbowFloorCm: number,
  keyboardThicknessCm: number
): number {
  return Math.max(0, elbowFloorCm - keyboardThicknessCm);
}

export function checkDeskFit(input: {
  deskMinCm: number;
  deskMaxCm: number;
  deskType: DeskType;
  sittingDeskMid: number;
  standingDeskMid: number;
}): DeskFitResult {
  const { deskMinCm, deskMaxCm, deskType, sittingDeskMid, standingDeskMid } =
    input;
  const inRange = (h: number) => h >= deskMinCm && h <= deskMaxCm;

  if (deskType === 'fixed') {
    const sitOk = inRange(sittingDeskMid);
    const standOk = inRange(standingDeskMid);
    // Fixed desk: typically sitting only
    if (sitOk) {
      return {
        sittingReachable: true,
        standingReachable: standOk,
        bothReachable: standOk,
        message: standOk
          ? 'The fixed height sits within both estimated sitting and standing midpoints (unusual for a true fixed desk—verify physically).'
          : 'Estimated sitting desk height is within this fixed height. Standing height is outside this single fixed height.',
      };
    }
    return {
      sittingReachable: false,
      standingReachable: standOk,
      bothReachable: false,
      message: `Estimated sitting midpoint (${roundCm(sittingDeskMid, 1)} cm) is outside ${deskMinCm}–${deskMaxCm} cm.`,
    };
  }

  const sitOk = inRange(sittingDeskMid);
  const standOk = inRange(standingDeskMid);
  if (sitOk && standOk) {
    return {
      sittingReachable: true,
      standingReachable: true,
      bothReachable: true,
      message:
        'Both selected heights are within the desk’s adjustable range. Desk height alone does not guarantee a full ergonomic fit.',
    };
  }
  if (sitOk && !standOk) {
    return {
      sittingReachable: true,
      standingReachable: false,
      bothReachable: false,
      message: `Sitting estimate is reachable, but standing midpoint (${roundCm(standingDeskMid, 1)} cm) is outside ${deskMinCm}–${deskMaxCm} cm.`,
    };
  }
  if (!sitOk && standOk) {
    return {
      sittingReachable: false,
      standingReachable: true,
      bothReachable: false,
      message: `Standing estimate is reachable, but sitting midpoint (${roundCm(sittingDeskMid, 1)} cm) is outside ${deskMinCm}–${deskMaxCm} cm.`,
    };
  }
  return {
    sittingReachable: false,
    standingReachable: false,
    bothReachable: false,
    message: `Neither estimated midpoint falls inside ${deskMinCm}–${deskMaxCm} cm.`,
  };
}

export function computeDeskHeight(params: {
  statureCm: number;
  position: DeskPosition;
  keyboardThicknessCm: number;
  seatedElbowCm: number | null;
  standingElbowCm: number | null;
  chairSeatCm: number | null;
  lowerLegCm: number | null;
  seatedEyeCm: number | null;
  standingEyeCm: number | null;
  deskFit: {
    deskMinCm: number;
    deskMaxCm: number;
    deskType: DeskType;
  } | null;
}): DeskHeightResult {
  const {
    statureCm,
    position,
    keyboardThicknessCm,
    seatedElbowCm,
    standingElbowCm,
    chairSeatCm,
    lowerLegCm,
    seatedEyeCm,
    standingEyeCm,
    deskFit,
  } = params;

  const warnings: string[] = [];
  const formulaSteps: string[] = [];

  const elbowMeasured =
    position === 'sitting' ? seatedElbowCm : standingElbowCm;
  const eyeMeasured = position === 'sitting' ? seatedEyeCm : standingEyeCm;

  const elbowMid =
    elbowMeasured != null
      ? elbowMeasured
      : estimateElbowFloor(statureCm, position);
  const elbowSource: HeightRangeCm['source'] =
    elbowMeasured != null ? 'measured' : 'estimated';
  const elbow = rangeAround(elbowMid, statureCm, elbowSource);

  const deskMid = deskFromElbow(elbowMid, keyboardThicknessCm);
  const desk = rangeAround(deskMid, statureCm, elbowSource);

  formulaSteps.push(
    elbowMeasured != null
      ? `Elbow (measured): ${roundCm(elbowMid, 1)} cm`
      : `Elbow (est. ${position === 'sitting' ? RATIO_SIT_ELBOW : RATIO_STAND_ELBOW}×H): ${roundCm(elbowMid, 1)} cm`
  );
  formulaSteps.push(
    `Desk surface ≈ elbow − keyboard (${roundCm(keyboardThicknessCm, 1)} cm) → ${roundCm(deskMid, 1)} cm`
  );

  let chair: HeightRangeCm | null = null;
  if (position === 'sitting') {
    const chairMid =
      chairSeatCm != null
        ? chairSeatCm
        : lowerLegCm != null
          ? lowerLegCm
          : estimateChairSeat(statureCm);
    const chairSource: HeightRangeCm['source'] =
      chairSeatCm != null || lowerLegCm != null ? 'measured' : 'estimated';
    chair = rangeAround(chairMid, statureCm, chairSource);
    formulaSteps.push(
      chairSource === 'measured'
        ? `Chair seat (from measurement): ${roundCm(chairMid, 1)} cm`
        : `Chair seat (est. ${RATIO_CHAIR}×H / popliteal heuristic): ${roundCm(chairMid, 1)} cm`
    );
  }

  const eyeMid =
    eyeMeasured != null
      ? eyeMeasured
      : estimateEyeFloor(statureCm, position);
  const eyeSource: HeightRangeCm['source'] =
    eyeMeasured != null ? 'measured' : 'estimated';
  const eyeFloor = rangeAround(eyeMid, statureCm, eyeSource);
  // Top of screen commonly near eye level or slightly below
  const monitorTop = rangeAround(eyeMid - 1, statureCm, eyeSource);
  formulaSteps.push(
    `Eye height (${eyeSource}): ${roundCm(eyeMid, 1)} cm → monitor top near ${roundCm(eyeMid - 1, 1)} cm`
  );

  if (elbowMeasured == null) {
    warnings.push(
      'Elbow height was estimated from stature. Measure elbow height for a tighter desk recommendation.'
    );
  }

  let fit: DeskFitResult | null = null;
  if (deskFit) {
    const sitElbow =
      seatedElbowCm != null
        ? seatedElbowCm
        : estimateElbowFloor(statureCm, 'sitting');
    const standElbow =
      standingElbowCm != null
        ? standingElbowCm
        : estimateElbowFloor(statureCm, 'standing');
    fit = checkDeskFit({
      deskMinCm: deskFit.deskMinCm,
      deskMaxCm: deskFit.deskMaxCm,
      deskType: deskFit.deskType,
      sittingDeskMid: deskFromElbow(sitElbow, keyboardThicknessCm),
      standingDeskMid: deskFromElbow(standElbow, keyboardThicknessCm),
    });
  }

  const postureTips =
    position === 'sitting'
      ? [
          'Feet flat on floor or footrest; thighs supported.',
          'Relaxed shoulders; elbows near keyboard height.',
          'Wrists close to neutral; avoid prolonged reach.',
          'Monitor roughly at or slightly below eye level; change posture periodically.',
        ]
      : [
          'Keyboard near relaxed standing elbow height.',
          'Neutral wrists; relaxed shoulders.',
          'Comfortable weight distribution; soft footwear if standing long.',
          'Top of display near eye level or slightly below; alternate sitting/standing.',
        ];

  return {
    statureCm: roundCm(statureCm, 2),
    position,
    keyboardThicknessCm: roundCm(keyboardThicknessCm, 1),
    chair,
    desk,
    monitorTop,
    elbowFloor: elbow,
    eyeFloor,
    footNote:
      position === 'sitting'
        ? 'Support feet on the floor or a footrest so thighs are comfortable under the desk.'
        : 'This result is a starting estimate. Fine-tune your standing desk so your shoulders stay relaxed and your wrists remain comfortable.',
    postureTips,
    deskFit: fit,
    modelNote: MODEL_NOTE,
    explanation:
      position === 'sitting'
        ? `Sitting setup midpoints — desk ${formatCm(desk.mid)}, chair ${chair ? formatCm(chair.mid) : 'n/a'}, monitor top ~${formatCm(monitorTop.mid)}.`
        : `Standing setup midpoints — desk ${formatCm(desk.mid)}, monitor top ~${formatCm(monitorTop.mid)}.`,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: DeskHeightResult,
  pageUrl: string,
  unitMode: HeightUnitMode = 'cm'
): string {
  const lines = [
    'Desk Height Calculator — Omega Calculators',
    '',
    `User Height: ${formatLengthDisplay(result.statureCm, unitMode)}`,
    `Position: ${result.position}`,
    '',
    `Recommended Desk Height: ${formatRange(result.desk, unitMode)}`,
  ];
  if (result.chair) {
    lines.push(
      `Recommended Chair Height: ${formatRange(result.chair, unitMode)}`
    );
  }
  lines.push(
    `Monitor Position: top of screen ~${formatRange(result.monitorTop, unitMode)}`,
    '',
    'Note:',
    'These are ergonomic starting estimates.',
    result.modelNote,
    '',
    pageUrl
  );
  return lines.join('\n');
}

/** Resolve stature cm from form fields (already parsed). */
export function statureFromFields(
  unitMode: HeightUnitMode,
  heightCm: number | null,
  feet: number | null,
  inches: number | null
): number | null {
  if (unitMode === 'cm') return heightCm;
  if (feet == null || inches == null) return null;
  return feetInchesToCm(feet, inches);
}

export function diagramScale(statureCm: number): number {
  // SVG viewBox height ~220; map stature to figure height
  return Math.min(1.15, Math.max(0.75, statureCm / 170));
}
