import {
  DISCLAIMER,
  MM_PER,
  MODEL_NOTE,
  type AngleOfImpactInput,
  type AngleOfImpactResult,
  type LengthUnit,
} from './types';

export function toMillimeters(value: number, unit: LengthUnit): number {
  return value * MM_PER[unit];
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  if (from === to) return value;
  return toMillimeters(value, from) / MM_PER[to];
}

/** α = arcsin(w / l) in degrees. Requires 0 ≤ w/l ≤ 1. */
export function angleOfImpactDegrees(width: number, length: number): number {
  if (!Number.isFinite(width) || !Number.isFinite(length)) {
    throw new Error('Invalid dimensions');
  }
  if (length <= 0 || width <= 0) {
    throw new Error('Dimensions must be positive');
  }
  if (width > length) {
    throw new Error('Width exceeds length');
  }
  const ratio = width / length;
  if (ratio < 0 || ratio > 1) {
    throw new Error('Invalid width/length ratio');
  }
  return Math.asin(ratio) * (180 / Math.PI);
}

export function formatAngleDegrees(degrees: number): string {
  const rounded = Math.round(degrees * 100) / 100;
  return `${rounded.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}°`;
}

export function formatRatio(ratio: number): string {
  return ratio.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  });
}

export function formatMeasure(value: number, unit: LengthUnit): string {
  const rounded =
    Math.abs(value) >= 100
      ? Math.round(value * 100) / 100
      : Math.round(value * 10000) / 10000;
  return `${rounded.toLocaleString('en-US', {
    maximumFractionDigits: 4,
  })} ${unit}`;
}

function buildInterpretation(angleDegrees: number): string {
  if (angleDegrees >= 85) {
    return 'Near 90° — the idealized stain is nearly circular (near-perpendicular impact under this model).';
  }
  if (angleDegrees >= 60) {
    return 'Moderately high angle — the ellipse is only mildly elongated.';
  }
  if (angleDegrees >= 30) {
    return 'Intermediate angle — a clear elliptical elongation relative to a circular stain.';
  }
  return 'Lower angle — a more elongated elliptical stain under the simplified width/length model. The angle alone does not establish droplet origin or full travel direction.';
}

export function calculateAngleOfImpact(
  input: AngleOfImpactInput
): AngleOfImpactResult {
  const length = Number(String(input.length).trim());
  const width = Number(String(input.width).trim());
  if (!Number.isFinite(length) || !Number.isFinite(width)) {
    throw new Error('Invalid numeric input');
  }

  const lengthMm = toMillimeters(length, input.lengthUnit);
  const widthMm = toMillimeters(width, input.widthUnit);
  const angleDegrees = angleOfImpactDegrees(widthMm, lengthMm);
  const ratio = widthMm / lengthMm;

  const formulaSteps = [
    `Convert to a common unit (mm): length = ${formatMeasure(lengthMm, 'mm')}, width = ${formatMeasure(widthMm, 'mm')}.`,
    `Width / Length = ${formatMeasure(width, input.widthUnit)} / ${formatMeasure(length, input.lengthUnit)} → ratio = ${formatRatio(ratio)}.`,
    `Angle α = arcsin(${formatRatio(ratio)}).`,
    `α = ${formatAngleDegrees(angleDegrees)} (radians × 180/π).`,
  ];

  return {
    length,
    width,
    lengthUnit: input.lengthUnit,
    widthUnit: input.widthUnit,
    lengthMm,
    widthMm,
    ratio,
    angleDegrees,
    angleLabel: formatAngleDegrees(angleDegrees),
    ratioLabel: formatRatio(ratio),
    formulaSteps,
    interpretation: buildInterpretation(angleDegrees),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AngleOfImpactResult,
  pageUrl: string
): string {
  return [
    'Angle of Impact Calculator',
    `Length (l): ${formatMeasure(result.length, result.lengthUnit)}`,
    `Width (w): ${formatMeasure(result.width, result.widthUnit)}`,
    `Ratio w/l: ${result.ratioLabel}`,
    `Angle of impact (α): ${result.angleLabel}`,
    pageUrl,
  ].join('\n');
}
