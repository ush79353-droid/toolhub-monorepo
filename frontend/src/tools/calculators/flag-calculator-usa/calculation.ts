import {
  DISCLAIMER,
  FLAG_COEFF,
  MM_PER,
  MODEL_NOTE,
  OFFICIAL_FLY,
  OFFICIAL_HOIST,
  type FlagResult,
  type LengthUnit,
} from './types';

export const STAR_ROW_COUNTS = [6, 5, 6, 5, 6, 5, 6, 5, 6] as const;

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  return (value * MM_PER[from]) / MM_PER[to];
}

export function calculateFlagLength(width: number): number {
  return (width * OFFICIAL_FLY) / OFFICIAL_HOIST;
}

export function calculateFlagWidth(length: number): number {
  return (length * OFFICIAL_HOIST) / OFFICIAL_FLY;
}

export function calculateFlagAspectRatio(
  width: number,
  length: number
): number {
  if (!(width > 0)) throw new Error('Invalid width');
  return length / width;
}

export function calculateStripeWidth(flagWidth: number): number {
  return flagWidth / 13;
}

export function calculateUnionWidth(flagWidth: number): number {
  return (flagWidth * 7) / 13;
}

export function calculateUnionLength(flagLength: number): number {
  return (flagLength * 2) / 5;
}

export function calculateStarDiameter(flagWidth: number): number {
  return flagWidth * FLAG_COEFF.starDiameter;
}

export function calculateStarRowGap(flagWidth: number): number {
  return flagWidth * FLAG_COEFF.starRowGap;
}

export function calculateStarColGap(flagWidth: number): number {
  return flagWidth * FLAG_COEFF.starColGap;
}

export function calculateProportionCoefficient(
  width: number,
  length: number
): number {
  const official = OFFICIAL_FLY / OFFICIAL_HOIST;
  return calculateFlagAspectRatio(width, length) / official;
}

const RATIO_EPS = 1e-6;

export function ratioMatchesOfficial(
  width: number,
  length: number
): boolean {
  return (
    Math.abs(
      calculateFlagAspectRatio(width, length) -
        OFFICIAL_FLY / OFFICIAL_HOIST
    ) < RATIO_EPS
  );
}

export function formatMeasure(n: number, unit: LengthUnit): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Math.round(n * 1e6) / 1e6;
  return `${rounded.toLocaleString('en-US', {
    maximumFractionDigits: 6,
    minimumFractionDigits: 0,
  })} ${unit}`;
}

export function calculateFlagDimensions(
  width: number,
  length: number,
  unit: LengthUnit
): FlagResult {
  if (!(width > 0) || !(length > 0)) {
    throw new Error('Dimensions must be positive');
  }
  const stripeHeight = calculateStripeWidth(width);
  const unionHeight = calculateUnionWidth(width);
  const unionLength = calculateUnionLength(length);
  const starDiameter = calculateStarDiameter(width);
  const starRowGap = calculateStarRowGap(width);
  const starColGap = calculateStarColGap(width);
  const aspectRatio = calculateFlagAspectRatio(width, length);
  const officialRatio = OFFICIAL_FLY / OFFICIAL_HOIST;
  const matches = ratioMatchesOfficial(width, length);
  const proportionCoefficient = calculateProportionCoefficient(
    width,
    length
  );

  return {
    width,
    length,
    unit,
    stripeHeight,
    unionHeight,
    unionLength,
    starDiameter,
    starRowGap,
    starColGap,
    aspectRatio,
    officialRatio,
    ratioMatchesOfficial: matches,
    proportionCoefficient,
    starRows: STAR_ROW_COUNTS,
    formulaLines: [
      `L = W × ${OFFICIAL_FLY}/${OFFICIAL_HOIST}`,
      `H (stripe) = W / 13`,
      `C (union height) = 7W / 13`,
      `D (union length) = 2L / 5`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: FlagResult,
  pageUrl: string
): string {
  return [
    'Flag Calculator | USA',
    `Width (W): ${formatMeasure(result.width, result.unit)}`,
    `Length (L): ${formatMeasure(result.length, result.unit)}`,
    `Stripe height (H): ${formatMeasure(result.stripeHeight, result.unit)}`,
    `Union height (C): ${formatMeasure(result.unionHeight, result.unit)}`,
    `Union length (D): ${formatMeasure(result.unionLength, result.unit)}`,
    `Star diameter (K): ${formatMeasure(result.starDiameter, result.unit)}`,
    `Aspect ratio L/W: ${result.aspectRatio.toFixed(6)} (official ${result.officialRatio})`,
    `Proportion coefficient: ${result.proportionCoefficient.toFixed(6)}`,
    result.ratioMatchesOfficial
      ? 'Matches official 10:19 proportion.'
      : 'Custom proportions (not exact 10:19).',
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}

/** Normalized star centers in canton coords (0–1 relative to union). */
export function starCentersNormalized(): { x: number; y: number }[] {
  const rows = STAR_ROW_COUNTS;
  const points: { x: number; y: number }[] = [];
  const rowCount = rows.length;
  for (let r = 0; r < rowCount; r += 1) {
    const count = rows[r]!;
    const y = (r + 1) / (rowCount + 1);
    for (let c = 0; c < count; c += 1) {
      const x = (c + 1) / (count + 1);
      points.push({ x, y });
    }
  }
  return points;
}

/** Five-pointed star path centered at (cx, cy) with outer radius R. */
export function starPath(cx: number, cy: number, r: number): string {
  const points: string[] = [];
  for (let i = 0; i < 5; i += 1) {
    const outer = ((-90 + i * 72) * Math.PI) / 180;
    const inner = ((-90 + i * 72 + 36) * Math.PI) / 180;
    const ox = cx + r * Math.cos(outer);
    const oy = cy + r * Math.sin(outer);
    const ix = cx + r * 0.382 * Math.cos(inner);
    const iy = cy + r * 0.382 * Math.sin(inner);
    points.push(
      `${i === 0 ? 'M' : 'L'}${ox},${oy}`,
      `L${ix},${iy}`
    );
  }
  return `${points.join(' ')} Z`;
}
