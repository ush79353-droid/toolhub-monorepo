/**
 * Pure equal-tempered fret placement engine (no React / HTTP / Mongo).
 *
 * Dn = L · (1 − 2^(−n/12))
 * Rn = L / 2^(n/12)
 * Sn = Dn − D(n−1)  (S1 = D1)
 */

import {
  DISCLAIMER,
  LENGTH_UNITS,
  MM_PER_CM,
  MM_PER_INCH,
  MODEL_NOTE,
  type FretInput,
  type FretResult,
  type FretRow,
  type LengthUnit,
} from './types';

export function toMillimeters(value: number, unit: LengthUnit): number {
  if (unit === 'mm') return value;
  if (unit === 'cm') return value * MM_PER_CM;
  return value * MM_PER_INCH;
}

export function fromMillimeters(mm: number, unit: LengthUnit): number {
  if (unit === 'mm') return mm;
  if (unit === 'cm') return mm / MM_PER_CM;
  return mm / MM_PER_INCH;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  if (from === to) return value;
  return fromMillimeters(toMillimeters(value, from), to);
}

export function displayDecimals(unit: LengthUnit): number {
  if (unit === 'mm') return 2;
  return 3;
}

export function trimNum(n: number, maxDecimals: number): string {
  if (!Number.isFinite(n)) return '—';
  const fixed = n.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '') || '0';
}

export function formatLength(value: number, unit: LengthUnit): string {
  const short =
    LENGTH_UNITS.find((u) => u.id === unit)?.short ?? unit;
  return `${trimNum(value, displayDecimals(unit))} ${short}`;
}

/** Remaining vibrating length at fret n: L / 2^(n/12). */
export function remainingLength(scaleLength: number, fret: number): number {
  return scaleLength / 2 ** (fret / 12);
}

/** Distance from nut to fret n: L · (1 − 2^(−n/12)). */
export function distanceFromNut(scaleLength: number, fret: number): number {
  return scaleLength * (1 - 2 ** (-fret / 12));
}

/** Spacing between fret n−1 (or nut) and fret n. */
export function fretSpacing(scaleLength: number, fret: number): number {
  if (fret <= 1) return distanceFromNut(scaleLength, 1);
  return (
    distanceFromNut(scaleLength, fret) -
    distanceFromNut(scaleLength, fret - 1)
  );
}

export function buildFretRows(
  scaleLength: number,
  unit: LengthUnit,
  fretCount: number
): FretRow[] {
  const rows: FretRow[] = [];
  for (let n = 1; n <= fretCount; n++) {
    const fromNut = distanceFromNut(scaleLength, n);
    const remaining = remainingLength(scaleLength, n);
    const spacing = fretSpacing(scaleLength, n);
    rows.push({
      fret: n,
      fromNut,
      fromNutLabel: formatLength(fromNut, unit),
      remaining,
      remainingLabel: formatLength(remaining, unit),
      spacing,
      spacingLabel: formatLength(spacing, unit),
    });
  }
  return rows;
}

export function ordinalFret(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export function calculateFrets(
  input: FretInput,
  scaleLength: number
): FretResult {
  const frets = buildFretRows(scaleLength, input.unit, input.fretCount);
  const unitLabel =
    LENGTH_UNITS.find((u) => u.id === input.unit)?.label ?? input.unit;
  const scaleLengthMm = toMillimeters(scaleLength, input.unit);

  const preview = frets
    .filter((f) => [1, 5, 12, 24].includes(f.fret) || f.fret === input.fretCount)
    .map((f) => `Fret ${f.fret}: ${f.fromNutLabel}`)
    .join('\n');

  const summaryText = [
    `Scale length: ${formatLength(scaleLength, input.unit)}`,
    `Frets: ${input.fretCount}`,
    preview,
  ].join('\n');

  return {
    scaleLength,
    scaleLengthMm,
    unit: input.unit,
    unitLabel,
    fretCount: input.fretCount,
    frets,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: FretResult,
  pageUrl: string
): string {
  const lines = result.frets
    .map((f) => `${ordinalFret(f.fret)} fret: ${f.fromNutLabel}`)
    .join('\n');
  return `Scale length: ${formatLength(result.scaleLength, result.unit)}\nFrets: ${result.fretCount}\n${lines}\n${pageUrl}`;
}
