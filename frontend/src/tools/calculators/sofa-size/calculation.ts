/**
 * Pure sofa-size engine — meters / m² internally.
 */

import type {
  ClearanceLevel,
  FitLevel,
  LengthUnit,
  RoomFitResult,
  SofaConfig,
  SofaSizeResult,
  SofaType,
} from './types';

export const M_PER_MM = 0.001;
export const M_PER_CM = 0.01;
export const M_PER_IN = 0.0254;
export const M_PER_FT = 0.3048;
export const FT2_PER_M2 = 10.76391041671;

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function toMeters(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'mm':
      return value * M_PER_MM;
    case 'cm':
      return value * M_PER_CM;
    case 'm':
      return value;
    case 'in':
      return value * M_PER_IN;
    case 'ft':
      return value * M_PER_FT;
    default:
      return NaN;
  }
}

export function fromMeters(meters: number, unit: LengthUnit): number {
  if (!Number.isFinite(meters)) return NaN;
  switch (unit) {
    case 'mm':
      return meters / M_PER_MM;
    case 'cm':
      return meters / M_PER_CM;
    case 'm':
      return meters;
    case 'in':
      return meters / M_PER_IN;
    case 'ft':
      return meters / M_PER_FT;
    default:
      return NaN;
  }
}

export function calculateUsableSeatWidth(
  overallWidth: number,
  armLeft: number,
  armRight: number
): number {
  if (
    !Number.isFinite(overallWidth) ||
    !Number.isFinite(armLeft) ||
    !Number.isFinite(armRight) ||
    overallWidth <= 0 ||
    armLeft < 0 ||
    armRight < 0
  ) {
    return NaN;
  }
  if (armLeft + armRight > overallWidth) return NaN;
  return overallWidth - armLeft - armRight;
}

export function seatWidthPerPerson(
  usableSeatWidth: number,
  seats: number
): number {
  if (
    !Number.isFinite(usableSeatWidth) ||
    !Number.isFinite(seats) ||
    seats <= 0
  ) {
    return NaN;
  }
  return usableSeatWidth / seats;
}

export function estimateSeatingCapacity(
  usableSeatWidth: number,
  personWidth: number
): number {
  if (
    !Number.isFinite(usableSeatWidth) ||
    !Number.isFinite(personWidth) ||
    personWidth <= 0 ||
    usableSeatWidth < 0
  ) {
    return NaN;
  }
  return Math.floor(usableSeatWidth / personWidth);
}

export function rectangularFootprint(
  width: number,
  depth: number
): number {
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(depth) ||
    width < 0 ||
    depth < 0
  ) {
    return NaN;
  }
  return width * depth;
}

/** A = A1 + A2 − overlap (all in same length unit → area unit²). */
export function lShapedFootprint(
  aW: number,
  aD: number,
  bW: number,
  bD: number,
  overlapW: number,
  overlapD: number
): number {
  const a1 = rectangularFootprint(aW, aD);
  const a2 = rectangularFootprint(bW, bD);
  const ov = rectangularFootprint(
    Math.max(0, overlapW),
    Math.max(0, overlapD)
  );
  if (![a1, a2, ov].every(Number.isFinite)) return NaN;
  return a1 + a2 - ov;
}

export function roomArea(length: number, width: number): number {
  return rectangularFootprint(length, width);
}

export function coveragePercent(
  sofaArea: number,
  roomAreaValue: number
): number {
  if (
    !Number.isFinite(sofaArea) ||
    !Number.isFinite(roomAreaValue) ||
    roomAreaValue <= 0
  ) {
    return NaN;
  }
  return (sofaArea / roomAreaValue) * 100;
}

function classifyFit(
  fits: boolean,
  minClearance: number,
  required: number
): FitLevel {
  if (!fits) return 'does_not_fit';
  if (minClearance >= required) return 'comfortable';
  if (minClearance >= required * 0.5) return 'limited';
  return 'limited';
}

/**
 * Usable room after wall clearance on both sides.
 * Orientation A: sofa W along room L, sofa D along room W.
 */
export function evaluateRoomFit(opts: {
  sofaW: number;
  sofaD: number;
  roomL: number;
  roomW: number;
  wallClearance: number;
}): RoomFitResult {
  const { sofaW, sofaD, roomL, roomW, wallClearance } = opts;
  if (
    ![sofaW, sofaD, roomL, roomW, wallClearance].every(
      (v) => Number.isFinite(v) && v >= 0
    )
  ) {
    return {
      orientationA: 'unknown',
      orientationB: 'unknown',
      best: 'unknown',
      clearanceA: NaN,
      clearanceB: NaN,
      limitingNote: 'Insufficient measurements for room fit.',
    };
  }

  const usableL = roomL - 2 * wallClearance;
  const usableW = roomW - 2 * wallClearance;

  const fitA =
    sofaW <= usableL + 1e-12 && sofaD <= usableW + 1e-12;
  const clearA = Math.min(usableL - sofaW, usableW - sofaD);

  const fitB =
    sofaW <= usableW + 1e-12 && sofaD <= usableL + 1e-12;
  const clearB = Math.min(usableW - sofaW, usableL - sofaD);

  const levelA = classifyFit(fitA, clearA, wallClearance || 0.01);
  const levelB = classifyFit(fitB, clearB, wallClearance || 0.01);

  let best: RoomFitResult['best'] = 'neither';
  if (fitA && fitB) {
    best = clearA >= clearB ? 'A' : 'B';
  } else if (fitA) best = 'A';
  else if (fitB) best = 'B';

  let limitingNote = '';
  if (!fitA && !fitB) {
    limitingNote = `Sofa (${roundN(sofaW, 3)}×${roundN(sofaD, 3)} m) exceeds usable room (${roundN(usableL, 3)}×${roundN(usableW, 3)} m) in both orientations.`;
  } else if (best === 'A') {
    limitingNote =
      'Preferred orientation A: sofa width along room length.';
  } else if (best === 'B') {
    limitingNote =
      'Preferred orientation B: sofa width along room width.';
  }

  return {
    orientationA: levelA,
    orientationB: levelB,
    best,
    clearanceA: clearA,
    clearanceB: clearB,
    limitingNote,
  };
}

function boxFitsOpening(
  box: [number, number, number],
  openW: number,
  openH: number
): boolean {
  const [a, b, c] = [...box].sort((x, y) => x - y);
  // Face-on: any two dims through opening (smallest two often best for door)
  const pairs: [number, number][] = [
    [a, b],
    [a, c],
    [b, c],
  ];
  return pairs.some(([w, h]) => w <= openW + 1e-12 && h <= openH + 1e-12);
}

export function assessDoorway(opts: {
  sofaW: number;
  sofaD: number;
  sofaH: number;
  doorW: number;
  doorH: number;
  frameClearance: number;
}): ClearanceLevel {
  const clearW = opts.doorW - 2 * opts.frameClearance;
  const clearH = opts.doorH - opts.frameClearance;
  if (
    ![
      opts.sofaW,
      opts.sofaD,
      opts.sofaH,
      clearW,
      clearH,
    ].every((v) => Number.isFinite(v) && v > 0)
  ) {
    return 'unknown';
  }
  if (boxFitsOpening([opts.sofaW, opts.sofaD, opts.sofaH], clearW, clearH)) {
    return 'needs_route'; // basic dims OK but route not proven
  }
  return 'obstruction';
}

export function assessHallway(opts: {
  sofaW: number;
  sofaD: number;
  sofaH: number;
  hallW: number;
  hallH: number;
}): ClearanceLevel {
  if (
    ![
      opts.sofaW,
      opts.sofaD,
      opts.sofaH,
      opts.hallW,
      opts.hallH,
    ].every((v) => Number.isFinite(v) && v > 0)
  ) {
    return 'unknown';
  }
  // Straight pass: min of sofa plan dims vs hall width; height vs hall height
  const minPlan = Math.min(opts.sofaW, opts.sofaD);
  const maxPlan = Math.max(opts.sofaW, opts.sofaD);
  if (opts.sofaH <= opts.hallH && minPlan <= opts.hallW) {
    if (maxPlan > opts.hallW) return 'needs_route'; // may need upright tilt
    return 'basic_ok';
  }
  if (boxFitsOpening([opts.sofaW, opts.sofaD, opts.sofaH], opts.hallW, opts.hallH)) {
    return 'needs_route';
  }
  return 'obstruction';
}

export function assessStaircase(opts: {
  sofaW: number;
  sofaD: number;
  sofaH: number;
  stairW: number;
  stairH: number;
  landingD: number;
  landingW: number;
}): ClearanceLevel {
  if (
    ![
      opts.sofaW,
      opts.sofaD,
      opts.sofaH,
      opts.stairW,
      opts.stairH,
    ].every((v) => Number.isFinite(v) && v > 0)
  ) {
    return 'unknown';
  }
  const stairOk = boxFitsOpening(
    [opts.sofaW, opts.sofaD, opts.sofaH],
    opts.stairW,
    opts.stairH
  );
  if (!stairOk) return 'obstruction';
  if (
    Number.isFinite(opts.landingD) &&
    Number.isFinite(opts.landingW) &&
    (Math.min(opts.sofaW, opts.sofaD) > Math.min(opts.landingD, opts.landingW) ||
      Math.max(opts.sofaW, opts.sofaD) >
        Math.max(opts.landingD, opts.landingW))
  ) {
    return 'needs_route';
  }
  return 'needs_route'; // never claim guaranteed stair navigation
}

export function assessElevator(opts: {
  sofaW: number;
  sofaD: number;
  sofaH: number;
  cabinW: number;
  cabinD: number;
  cabinH: number;
  doorW: number;
  doorH: number;
}): ClearanceLevel {
  const dims = [opts.sofaW, opts.sofaD, opts.sofaH];
  if (
    !dims.every((v) => Number.isFinite(v) && v > 0) ||
    ![opts.cabinW, opts.cabinD, opts.cabinH, opts.doorW, opts.doorH].every(
      (v) => Number.isFinite(v) && v > 0
    )
  ) {
    return 'unknown';
  }
  const doorOk = boxFitsOpening(dims as [number, number, number], opts.doorW, opts.doorH);
  if (!doorOk) return 'obstruction';
  // Cabin: sorted sofa dims must fit sorted cabin dims in some permutation
  const s = [...dims].sort((a, b) => a - b);
  const c = [opts.cabinW, opts.cabinD, opts.cabinH].sort((a, b) => a - b);
  const cabinOk = s[0] <= c[0] && s[1] <= c[1] && s[2] <= c[2];
  if (!cabinOk) return 'obstruction';
  return 'needs_route';
}

export function calculateSofaSize(input: {
  unit: LengthUnit;
  sofaType: SofaType;
  config: SofaConfig;
  overallWidthM: number;
  overallDepthM: number;
  overallHeightM: number;
  seatHeightM: number;
  seatDepthM: number;
  armLeftM: number;
  armRightM: number;
  seats: number;
  personWidthM: number;
  isLShape: boolean;
  moduleAM: { w: number; d: number };
  moduleBM: { w: number; d: number };
  overlapM: { w: number; d: number };
  room: null | {
    lengthM: number;
    widthM: number;
    heightM: number;
    wallClearanceM: number;
    otherFurnitureM2: number;
  };
  delivery: null | {
    doorW: number;
    doorH: number;
    frame: number;
    packW: number;
    packD: number;
    packH: number;
    hallW: number;
    hallH: number;
    stairW: number;
    stairH: number;
    landingD: number;
    landingW: number;
    elevCabinW: number;
    elevCabinD: number;
    elevCabinH: number;
    elevDoorW: number;
    elevDoorH: number;
  };
}): SofaSizeResult {
  const warnings = [
    'Starter and standard sizes are indicative ranges—not manufacturer guarantees.',
    'Delivery checks are preliminary dimensional screens only; tilting, corners, and obstacles need a route survey.',
  ];
  const formulaSteps: string[] = [];

  const usable = calculateUsableSeatWidth(
    input.overallWidthM,
    input.armLeftM,
    input.armRightM
  );
  formulaSteps.push(
    `W_seat = ${roundN(input.overallWidthM, 4)} − ${roundN(input.armLeftM, 4)} − ${roundN(input.armRightM, 4)} = ${roundN(usable, 4)} m`
  );

  const perPerson = seatWidthPerPerson(usable, input.seats);
  const estimated = estimateSeatingCapacity(usable, input.personWidthM);
  formulaSteps.push(
    `Per person = W_seat / N = ${roundN(perPerson, 4)} m; floor(capacity) = ${estimated}`
  );

  let footprintM2: number;
  if (input.isLShape) {
    footprintM2 = lShapedFootprint(
      input.moduleAM.w,
      input.moduleAM.d,
      input.moduleBM.w,
      input.moduleBM.d,
      input.overlapM.w,
      input.overlapM.d
    );
    formulaSteps.push(
      `L-footprint = A1 + A2 − overlap = ${roundN(footprintM2, 6)} m²`
    );
  } else {
    footprintM2 = rectangularFootprint(
      input.overallWidthM,
      input.overallDepthM
    );
    formulaSteps.push(
      `Footprint = W × D = ${roundN(footprintM2, 6)} m²`
    );
  }

  let roomAreaM2: number | null = null;
  let coverage: number | null = null;
  let remaining: number | null = null;
  let roomFit: RoomFitResult | null = null;

  if (input.room) {
    roomAreaM2 = roomArea(input.room.lengthM, input.room.widthM);
    coverage = coveragePercent(footprintM2, roomAreaM2);
    remaining = roomAreaM2 - footprintM2 - (input.room.otherFurnitureM2 || 0);
    roomFit = evaluateRoomFit({
      sofaW: input.overallWidthM,
      sofaD: input.overallDepthM,
      roomL: input.room.lengthM,
      roomW: input.room.widthM,
      wallClearance: input.room.wallClearanceM,
    });
    formulaSteps.push(
      `Room area = ${roundN(roomAreaM2, 4)} m²; coverage ≈ ${roundN(coverage, 2)}%`
    );
  }

  const deliveryNotes: string[] = [];
  let doorway: ClearanceLevel = 'unknown';
  let hallway: ClearanceLevel = 'unknown';
  let staircase: ClearanceLevel = 'unknown';
  let elevator: ClearanceLevel = 'unknown';

  if (input.delivery) {
    const w = input.delivery.packW || input.overallWidthM;
    const d = input.delivery.packD || input.overallDepthM;
    const h = input.delivery.packH || input.overallHeightM;
    doorway = assessDoorway({
      sofaW: w,
      sofaD: d,
      sofaH: h,
      doorW: input.delivery.doorW,
      doorH: input.delivery.doorH,
      frameClearance: input.delivery.frame,
    });
    hallway = assessHallway({
      sofaW: w,
      sofaD: d,
      sofaH: h,
      hallW: input.delivery.hallW,
      hallH: input.delivery.hallH,
    });
    staircase = assessStaircase({
      sofaW: w,
      sofaD: d,
      sofaH: h,
      stairW: input.delivery.stairW,
      stairH: input.delivery.stairH,
      landingD: input.delivery.landingD,
      landingW: input.delivery.landingW,
    });
    elevator = assessElevator({
      sofaW: w,
      sofaD: d,
      sofaH: h,
      cabinW: input.delivery.elevCabinW,
      cabinD: input.delivery.elevCabinD,
      cabinH: input.delivery.elevCabinH,
      doorW: input.delivery.elevDoorW,
      doorH: input.delivery.elevDoorH,
    });
    deliveryNotes.push(
      `Doorway: ${doorway}; hallway: ${hallway}; stairs: ${staircase}; elevator: ${elevator}.`
    );
    deliveryNotes.push(
      'Never treat a 2D dimensional pass as a delivery guarantee.'
    );
  }

  return {
    unit: input.unit,
    sofaType: input.sofaType,
    config: input.config,
    breakdown: {
      overallWidthM: input.overallWidthM,
      overallDepthM: input.overallDepthM,
      overallHeightM: input.overallHeightM,
      seatHeightM: input.seatHeightM,
      seatDepthM: input.seatDepthM,
      armLeftM: input.armLeftM,
      armRightM: input.armRightM,
      usableSeatWidthM: usable,
      seatPerPersonM: perPerson,
      estimatedSeats: estimated,
      footprintM2,
      footprintCm2: footprintM2 * 1e4,
      footprintFt2: footprintM2 * FT2_PER_M2,
      roomAreaM2,
      coveragePercent: coverage,
      remainingAreaM2: remaining,
      roomFit,
      doorway,
      hallway,
      staircase,
      elevator,
      deliveryNotes,
    },
    explanation: `Usable seat width ≈ ${roundN(fromMeters(usable, input.unit), 2)} ${input.unit}; footprint ≈ ${roundN(footprintM2, 3)} m²${
      roomFit
        ? `; room fit best orientation ${roomFit.best} (${roomFit.orientationA}/${roomFit.orientationB}).`
        : '.'
    }`,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: SofaSizeResult,
  pageUrl: string
): string {
  const b = result.breakdown;
  const u = result.unit;
  const len = (m: number) => `${roundN(fromMeters(m, u), 2)} ${u}`;
  return [
    'Sofa Size Calculator | Omega Calculators',
    '',
    result.explanation,
    `Type: ${result.sofaType} · Config: ${result.config}`,
    `Overall: ${len(b.overallWidthM)} × ${len(b.overallDepthM)} × ${len(b.overallHeightM)}`,
    `Usable seat width: ${len(b.usableSeatWidthM)} · Per person: ${len(b.seatPerPersonM)}`,
    `Est. seats (floor): ${b.estimatedSeats}`,
    `Footprint: ${roundN(b.footprintM2, 4)} m² (${roundN(b.footprintFt2, 3)} ft²)`,
    b.roomAreaM2 != null
      ? `Room: ${roundN(b.roomAreaM2, 3)} m² · Coverage ${roundN(b.coveragePercent ?? 0, 2)}% · Remaining ${roundN(b.remainingAreaM2 ?? 0, 3)} m²`
      : '',
    b.roomFit ? `Fit: ${b.roomFit.limitingNote}` : '',
    ...b.deliveryNotes,
    '',
    'Indicative planning tool — verify against product specs and a delivery survey.',
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

export const CLEARANCE_LABELS: Record<ClearanceLevel, string> = {
  basic_ok: 'Basic dimensions appear sufficient',
  needs_route: 'Requires further route measurements',
  obstruction: 'Clear dimensional obstruction',
  unknown: 'Insufficient data',
};

export const FIT_LABELS: Record<FitLevel, string> = {
  comfortable: 'Fits comfortably',
  limited: 'Fits with limited clearance',
  does_not_fit: 'Does not fit',
  unknown: 'Unknown',
};
