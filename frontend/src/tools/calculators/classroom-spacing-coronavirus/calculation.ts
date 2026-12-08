/**
 * Classroom Spacing Calculator – pure geometry engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ClassroomSpacingResult,
  type DeskPlacement,
  type SeatingMode,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function validatePositiveFinite(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function validateNonNegativeFinite(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

/** Edge gap needed so center-to-center ≥ socialDistance. */
export function socialEdgeGap(
  socialDistance: number,
  deskDim: number,
): number {
  if (!Number.isFinite(socialDistance) || socialDistance <= 0) return 0;
  if (!Number.isFinite(deskDim) || deskDim <= 0) return 0;
  return Math.max(0, socialDistance - deskDim);
}

export function effectiveEdgeGap(
  userGap: number,
  socialDistance: number,
  deskDim: number,
): number {
  return Math.max(userGap, socialEdgeGap(socialDistance, deskDim));
}

/** How many items of size `desk` with inter-item gap `gap` fit in `room`. */
export function countAlong(
  room: number,
  desk: number,
  gap: number,
): number {
  if (!(room > 0) || !(desk > 0) || !(gap >= 0)) return 0;
  if (desk > room) return 0;
  return Math.floor((room + gap) / (desk + gap));
}

export function calculateAvailableSeatingArea(
  length: number,
  width: number,
): number {
  return length * width;
}

interface LayoutCandidate {
  capacity: number;
  rows: number;
  desksPerRowMax: number;
  placements: DeskPlacement[];
  deskAlong: number;
  deskAcross: number;
  gapAlong: number;
  gapAcross: number;
  roomAlong: number;
  roomAcross: number;
  orientationLabel: string;
}

function placeRectangular(
  roomAlong: number,
  roomAcross: number,
  deskAlong: number,
  deskAcross: number,
  gapAlong: number,
  gapAcross: number,
  orientationLabel: string,
): LayoutCandidate {
  const nAlong = countAlong(roomAlong, deskAlong, gapAlong);
  const nAcross = countAlong(roomAcross, deskAcross, gapAcross);
  const pitchAlong = deskAlong + gapAlong;
  const pitchAcross = deskAcross + gapAcross;
  const placements: DeskPlacement[] = [];

  for (let row = 0; row < nAlong; row++) {
    for (let col = 0; col < nAcross; col++) {
      placements.push({
        x: col * pitchAcross,
        y: row * pitchAlong,
        w: deskAcross,
        h: deskAlong,
        row,
        col,
      });
    }
  }

  return {
    capacity: nAlong * nAcross,
    rows: nAlong,
    desksPerRowMax: nAcross,
    placements,
    deskAlong,
    deskAcross,
    gapAlong,
    gapAcross,
    roomAlong,
    roomAcross,
    orientationLabel,
  };
}

function placeTriangular(
  roomAlong: number,
  roomAcross: number,
  deskAlong: number,
  deskAcross: number,
  gapAlong: number,
  gapAcross: number,
  orientationLabel: string,
): LayoutCandidate {
  if (deskAlong > roomAlong || deskAcross > roomAcross) {
    return {
      capacity: 0,
      rows: 0,
      desksPerRowMax: 0,
      placements: [],
      deskAlong,
      deskAcross,
      gapAlong,
      gapAcross,
      roomAlong,
      roomAcross,
      orientationLabel,
    };
  }

  const pitchAlong = deskAlong + gapAlong;
  const pitchAcross = deskAcross + gapAcross;
  const offset = pitchAcross / 2;
  const placements: DeskPlacement[] = [];
  let row = 0;
  let desksPerRowMax = 0;

  while (true) {
    const y = row * pitchAlong;
    if (y + deskAlong > roomAlong + 1e-9) break;

    const startX = row % 2 === 0 ? 0 : offset;
    let col = 0;
    let rowCount = 0;
    while (true) {
      const x = startX + col * pitchAcross;
      if (x + deskAcross > roomAcross + 1e-9) break;
      if (x >= -1e-9) {
        placements.push({
          x,
          y,
          w: deskAcross,
          h: deskAlong,
          row,
          col,
        });
        rowCount++;
      }
      col++;
      if (col > 10_000) break;
    }
    desksPerRowMax = Math.max(desksPerRowMax, rowCount);
    row++;
    if (row > 10_000) break;
  }

  return {
    capacity: placements.length,
    rows: row,
    desksPerRowMax,
    placements,
    deskAlong,
    deskAcross,
    gapAlong,
    gapAcross,
    roomAlong,
    roomAcross,
    orientationLabel,
  };
}

function bestLayout(
  mode: SeatingMode,
  L: number,
  W: number,
  deskL: number,
  deskW: number,
  gapFront: number,
  gapSide: number,
  social: number,
): LayoutCandidate {
  const candidates: LayoutCandidate[] = [];

  const configs: Array<{
    roomAlong: number;
    roomAcross: number;
    deskAlong: number;
    deskAcross: number;
    label: string;
  }> = [
    {
      roomAlong: L,
      roomAcross: W,
      deskAlong: deskL,
      deskAcross: deskW,
      label: 'desk length along room length',
    },
    {
      roomAlong: L,
      roomAcross: W,
      deskAlong: deskW,
      deskAcross: deskL,
      label: 'desk width along room length',
    },
    {
      roomAlong: W,
      roomAcross: L,
      deskAlong: deskL,
      deskAcross: deskW,
      label: 'axes swapped; desk length along width',
    },
    {
      roomAlong: W,
      roomAcross: L,
      deskAlong: deskW,
      deskAcross: deskL,
      label: 'axes swapped; desk width along width',
    },
  ];

  for (const c of configs) {
    const gAlong = effectiveEdgeGap(gapFront, social, c.deskAlong);
    const gAcross = effectiveEdgeGap(gapSide, social, c.deskAcross);
    const place = mode === 'rectangular' ? placeRectangular : placeTriangular;
    candidates.push(
      place(
        c.roomAlong,
        c.roomAcross,
        c.deskAlong,
        c.deskAcross,
        gAlong,
        gAcross,
        c.label,
      ),
    );
  }

  candidates.sort((a, b) => b.capacity - a.capacity);
  return (
    candidates[0] ?? {
      capacity: 0,
      rows: 0,
      desksPerRowMax: 0,
      placements: [],
      deskAlong: deskL,
      deskAcross: deskW,
      gapAlong: gapFront,
      gapAcross: gapSide,
      roomAlong: L,
      roomAcross: W,
      orientationLabel: 'none',
    }
  );
}

export function calculateRectangularSeating(args: {
  length: number;
  width: number;
  deskLength: number;
  deskWidth: number;
  gapFront: number;
  gapSide: number;
  socialDistance: number;
}): LayoutCandidate {
  return bestLayout(
    'rectangular',
    args.length,
    args.width,
    args.deskLength,
    args.deskWidth,
    args.gapFront,
    args.gapSide,
    args.socialDistance,
  );
}

export function calculateTriangularSeating(args: {
  length: number;
  width: number;
  deskLength: number;
  deskWidth: number;
  gapFront: number;
  gapSide: number;
  socialDistance: number;
}): LayoutCandidate {
  return bestLayout(
    'triangular',
    args.length,
    args.width,
    args.deskLength,
    args.deskWidth,
    args.gapFront,
    args.gapSide,
    args.socialDistance,
  );
}

export function calculateMaximumClassroomCapacity(args: {
  mode: SeatingMode;
  length: number;
  width: number;
  deskLength: number;
  deskWidth: number;
  gapFront: number;
  gapSide: number;
  socialDistance: number;
}): ClassroomSpacingResult | null {
  const {
    mode,
    length,
    width,
    deskLength,
    deskWidth,
    gapFront,
    gapSide,
    socialDistance,
  } = args;

  if (
    !validatePositiveFinite(length) ||
    !validatePositiveFinite(width) ||
    !validatePositiveFinite(deskLength) ||
    !validatePositiveFinite(deskWidth) ||
    !validatePositiveFinite(socialDistance) ||
    !validateNonNegativeFinite(gapFront) ||
    !validateNonNegativeFinite(gapSide)
  ) {
    return null;
  }

  const layout = bestLayout(
    mode,
    length,
    width,
    deskLength,
    deskWidth,
    gapFront,
    gapSide,
    socialDistance,
  );

  const areaM2 = calculateAvailableSeatingArea(length, width);
  const effectiveGapFront = effectiveEdgeGap(
    gapFront,
    socialDistance,
    layout.deskAlong,
  );
  const effectiveGapSide = effectiveEdgeGap(
    gapSide,
    socialDistance,
    layout.deskAcross,
  );

  return {
    mode,
    areaM2,
    areaLength: length,
    areaWidth: width,
    deskLength,
    deskWidth,
    effectiveGapSide,
    effectiveGapFront,
    socialDistance,
    rows: layout.rows,
    desksPerRowMax: layout.desksPerRowMax,
    capacity: layout.capacity,
    placements: layout.placements,
    layoutRoomAlong: layout.roomAlong,
    layoutRoomAcross: layout.roomAcross,
    orientationLabel: layout.orientationLabel,
    summaryText: `The area can fit ${layout.capacity} students (${mode}).`,
    explanation: `${MODEL_NOTE} Best orientation: ${layout.orientationLabel}. Effective gaps side ${effectiveGapSide.toFixed(2)} m / front ${effectiveGapFront.toFixed(2)} m.`,
  };
}

export function formatClassroomCapacityResult(
  result: ClassroomSpacingResult,
  pageUrl: string,
): string {
  return [
    `Mode ${result.mode}`,
    `Area ${result.areaLength}×${result.areaWidth} m (${result.areaM2.toFixed(2)} m²)`,
    `Desk ${result.deskLength}×${result.deskWidth} m`,
    `Social ${result.socialDistance} m (center-to-center)`,
    `Gaps side ${result.effectiveGapSide.toFixed(2)} m / front ${result.effectiveGapFront.toFixed(2)} m`,
    `Capacity ${result.capacity} students`,
    pageUrl,
  ].join('\n');
}

export function formatResultSummary(
  result: ClassroomSpacingResult,
  pageUrl: string,
): string {
  return formatClassroomCapacityResult(result, pageUrl);
}

export function generateSeatingDiagramData(result: ClassroomSpacingResult): {
  roomAlong: number;
  roomAcross: number;
  placements: DeskPlacement[];
} {
  return {
    roomAlong: result.layoutRoomAlong,
    roomAcross: result.layoutRoomAcross,
    placements: result.placements,
  };
}
