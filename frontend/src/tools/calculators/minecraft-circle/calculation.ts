import {
  DISCLAIMER,
  MODEL_NOTE,
  type CellKind,
  type MinecraftCircleResult,
} from './types';

/**
 * Cell (x,y) belongs to a filled disk of integer diameter D.
 * Center at ((D-1)/2, (D-1)/2); include cell if distance of cell center ≤ R.
 */
export function isInFilledCircle(
  x: number,
  y: number,
  diameter: number
): boolean {
  if (diameter <= 0) return false;
  if (diameter === 1) return x === 0 && y === 0;
  const cx = (diameter - 1) / 2;
  const cy = (diameter - 1) / 2;
  const dx = x - cx;
  const dy = y - cy;
  const r = diameter / 2;
  // Slight epsilon so edge cells on even diameters stay consistent
  return dx * dx + dy * dy <= r * r + 1e-9;
}

export function generateFilledCircle(diameter: number): boolean[][] {
  const grid: boolean[][] = [];
  for (let y = 0; y < diameter; y++) {
    const row: boolean[] = [];
    for (let x = 0; x < diameter; x++) {
      row.push(isInFilledCircle(x, y, diameter));
    }
    grid.push(row);
  }
  return grid;
}

/**
 * Outline with thickness T: outer filled(D) minus inner filled(max(0, D-2T)).
 * When D-2T ≤ 0, result is a solid disk.
 */
export function generateOutlinedCircle(
  diameter: number,
  thickness: number
): boolean[][] {
  const outer = generateFilledCircle(diameter);
  const innerD = Math.max(0, diameter - 2 * thickness);
  if (innerD <= 0) return outer;

  const inner = generateFilledCircle(innerD);
  const offset = Math.floor((diameter - innerD) / 2);
  const ring: boolean[][] = [];
  for (let y = 0; y < diameter; y++) {
    const row: boolean[] = [];
    for (let x = 0; x < diameter; x++) {
      const ix = x - offset;
      const iy = y - offset;
      const inInner =
        ix >= 0 &&
        iy >= 0 &&
        ix < innerD &&
        iy < innerD &&
        inner[iy]![ix]!;
      row.push(outer[y]![x]! && !inInner);
    }
    ring.push(row);
  }
  return ring;
}

export function calculateCircleBlockCount(mask: boolean[][]): number {
  let n = 0;
  for (const row of mask) {
    for (const cell of row) {
      if (cell) n++;
    }
  }
  return n;
}

export function buildCellKinds(
  diameter: number,
  thickness: number,
  ringMask: boolean[][]
): CellKind[][] {
  const outer = generateFilledCircle(diameter);
  const kinds: CellKind[][] = [];
  for (let y = 0; y < diameter; y++) {
    const row: CellKind[] = [];
    for (let x = 0; x < diameter; x++) {
      if (ringMask[y]![x]!) row.push('ring');
      else if (outer[y]![x]!) row.push('interior');
      else row.push('empty');
    }
    kinds.push(row);
  }
  return kinds;
}

export function generateCirclePatternText(mask: boolean[][]): string {
  return mask
    .map((row) => row.map((c) => (c ? '#' : '.')).join(''))
    .join('\n');
}

export function isSymmetric(mask: boolean[][]): boolean {
  const d = mask.length;
  for (let y = 0; y < d; y++) {
    for (let x = 0; x < d; x++) {
      const v = mask[y]![x]!;
      if (mask[y]![d - 1 - x]! !== v) return false;
      if (mask[d - 1 - y]![x]! !== v) return false;
      if (mask[x]![y]! !== v) return false;
    }
  }
  return true;
}

export function generateMinecraftCircle(
  diameter: number,
  thickness: number
): MinecraftCircleResult {
  const ringMask = generateOutlinedCircle(diameter, thickness);
  const cells = buildCellKinds(diameter, thickness, ringMask);
  const blockCount = calculateCircleBlockCount(ringMask);
  const patternText = generateCirclePatternText(ringMask);

  return {
    diameter,
    thickness,
    width: diameter,
    height: diameter,
    ringMask,
    cells,
    blockCount,
    patternText,
    summaryText: `${diameter}×${diameter} · thickness ${thickness} · ${blockCount} blocks`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MinecraftCircleResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    `Diameter ${result.diameter} · Thickness ${result.thickness}`,
    result.patternText,
    pageUrl,
  ].join('\n');
}
