import {
  CM_PER_INCH,
  DISCLAIMER,
  INCH_PER_FOOT,
  INCH_PER_METER,
  MM_PER_INCH,
  MODEL_NOTE,
  type LengthUnit,
  type PictureFrameResult,
} from './types';

export function convertToInches(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'in':
      return value;
    case 'ft':
      return value * INCH_PER_FOOT;
    case 'cm':
      return value / CM_PER_INCH;
    case 'mm':
      return value / MM_PER_INCH;
    case 'm':
      return value * INCH_PER_METER;
  }
}

export function convertFromInches(inches: number, unit: LengthUnit): number {
  switch (unit) {
    case 'in':
      return inches;
    case 'ft':
      return inches / INCH_PER_FOOT;
    case 'cm':
      return inches * CM_PER_INCH;
    case 'mm':
      return inches * MM_PER_INCH;
    case 'm':
      return inches / INCH_PER_METER;
  }
}

export function convertMeasurement(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  if (from === to) return value;
  return convertFromInches(convertToInches(value, from), to);
}

export function parseLength(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function parsePositiveInt(raw: string): number | null {
  const n = parseLength(raw);
  if (n == null) return null;
  if (!Number.isInteger(n) || n < 1) return null;
  return n;
}

export function roundLength(value: number): number {
  if (!Number.isFinite(value)) return value;
  return Math.round(value * 1e4) / 1e4;
}

export function formatLength(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const r = roundLength(value);
  if (Number.isInteger(r)) return String(r);
  return String(r);
}

export function formatArea(value: number, unit: LengthUnit): string {
  if (!Number.isFinite(value)) return '—';
  return `${formatLength(value)} ${unit}²`;
}

export function calculateCollageGrid(args: {
  columns: number;
  rows: number;
  picWidth: number;
  picHeight: number;
  hSpacing: number;
  vSpacing: number;
}): { width: number; height: number; count: number } {
  const { columns: C, rows: R, picWidth: Wp, picHeight: Hp, hSpacing: Sh, vSpacing: Sv } =
    args;
  return {
    width: C * Wp + (C - 1) * Sh,
    height: R * Hp + (R - 1) * Sv,
    count: C * R,
  };
}

export function calculatePictureFrame(args: {
  frameType: 'picture' | 'collage';
  unit: LengthUnit;
  contentWidth: number;
  contentHeight: number;
  contentDepth: number;
  matLeft: number;
  matRight: number;
  matTop: number;
  matBottom: number;
  moulding: number;
  pictureClearance: number;
  matClearance: number;
  frameClearance: number;
  collageWidth: number | null;
  collageHeight: number | null;
  collageCount: number | null;
}): PictureFrameResult {
  const u = args.unit;
  const toOut = (inches: number) =>
    roundLength(convertFromInches(inches, u));

  const picW = convertToInches(args.contentWidth, u);
  const picH = convertToInches(args.contentHeight, u);
  const picD = convertToInches(args.contentDepth, u);
  const mL = convertToInches(args.matLeft, u);
  const mR = convertToInches(args.matRight, u);
  const mT = convertToInches(args.matTop, u);
  const mB = convertToInches(args.matBottom, u);
  const F = convertToInches(args.moulding, u);
  const cPic = convertToInches(args.pictureClearance, u);
  const cMat = convertToInches(args.matClearance, u);
  const cFrame = convertToInches(args.frameClearance, u);

  const openingW = picW + 2 * cPic;
  const openingH = picH + 2 * cPic;
  const matOuterW = openingW + mL + mR;
  const matOuterH = openingH + mT + mB;
  const frameOpenW = matOuterW + 2 * cMat;
  const frameOpenH = matOuterH + 2 * cMat;
  const outerW = frameOpenW + 2 * F + 2 * cFrame;
  const outerH = frameOpenH + 2 * F + 2 * cFrame;

  const outPicW = toOut(picW);
  const outPicH = toOut(picH);
  const outOuterW = toOut(outerW);
  const outOuterH = toOut(outerH);

  return {
    frameType: args.frameType,
    unit: u,
    pictureWidth: outPicW,
    pictureHeight: outPicH,
    pictureDepth: toOut(picD),
    pictureArea: roundLength(outPicW * outPicH),
    openingWidth: toOut(openingW),
    openingHeight: toOut(openingH),
    matOuterWidth: toOut(matOuterW),
    matOuterHeight: toOut(matOuterH),
    frameOpeningWidth: toOut(frameOpenW),
    frameOpeningHeight: toOut(frameOpenH),
    outerWidth: outOuterW,
    outerHeight: outOuterH,
    outerDepth: toOut(picD),
    perimeter: roundLength(2 * (outOuterW + outOuterH)),
    frameArea: roundLength(outOuterW * outOuterH),
    collageWidth:
      args.collageWidth != null ? roundLength(args.collageWidth) : null,
    collageHeight:
      args.collageHeight != null ? roundLength(args.collageHeight) : null,
    collageCount: args.collageCount,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PictureFrameResult,
  pageUrl: string
): string {
  const u = result.unit;
  const lines = [
    'Picture Frame Calculator — Omega Calculators',
    '',
    `Mode: ${result.frameType}`,
    `Unit: ${u}`,
  ];
  if (result.collageWidth != null && result.collageHeight != null) {
    lines.push(
      `Collage grid: ${formatLength(result.collageWidth)} × ${formatLength(result.collageHeight)} ${u} (${result.collageCount} pictures)`
    );
  }
  lines.push(
    `Picture: ${formatLength(result.pictureWidth)} × ${formatLength(result.pictureHeight)} × ${formatLength(result.pictureDepth)} ${u}`,
    `Picture area: ${formatArea(result.pictureArea, u)}`,
    `Opening: ${formatLength(result.openingWidth)} × ${formatLength(result.openingHeight)} ${u}`,
    `Mat outer: ${formatLength(result.matOuterWidth)} × ${formatLength(result.matOuterHeight)} ${u}`,
    `Frame opening: ${formatLength(result.frameOpeningWidth)} × ${formatLength(result.frameOpeningHeight)} ${u}`,
    `Outer frame: ${formatLength(result.outerWidth)} × ${formatLength(result.outerHeight)} ${u}`,
    `Perimeter: ${formatLength(result.perimeter)} ${u}`,
    `Outer area: ${formatArea(result.frameArea, u)}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl
  );
  return lines.join('\n');
}
