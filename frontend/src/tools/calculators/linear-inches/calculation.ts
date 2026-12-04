import {
  CM_PER_INCH,
  DISCLAIMER,
  INCH_PER_FOOT,
  INCH_PER_METER,
  MM_PER_INCH,
  MODEL_NOTE,
  type LengthUnit,
  type LinearInchesResult,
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

/** Preserve physical length when the unit selector changes. */
export function reexpressInUnit(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  if (from === to) return value;
  return convertFromInches(convertToInches(value, from), to);
}

export function calculateLinearInches(args: {
  length: number;
  lengthUnit: LengthUnit;
  width: number;
  widthUnit: LengthUnit;
  height: number;
  heightUnit: LengthUnit;
}): LinearInchesResult {
  const lengthInches = convertToInches(args.length, args.lengthUnit);
  const widthInches = convertToInches(args.width, args.widthUnit);
  const heightInches = convertToInches(args.height, args.heightUnit);
  const totalLinearInches = lengthInches + widthInches + heightInches;
  const totalLinearCm = totalLinearInches * CM_PER_INCH;

  let vs62Label: string;
  const delta = totalLinearInches - 62;
  if (Math.abs(delta) < 1e-9) {
    vs62Label = 'Equals the common 62 linear-inch checked-bag reference';
  } else if (delta < 0) {
    vs62Label = `${formatLinearInches(Math.abs(delta))} under the common 62 in reference`;
  } else {
    vs62Label = `${formatLinearInches(delta)} over the common 62 in reference`;
  }

  return {
    lengthInches,
    widthInches,
    heightInches,
    totalLinearInches,
    totalLinearCm,
    vs62Label,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatLinearInches(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Math.round(value * 1000) / 1000;
  if (Number.isInteger(rounded)) return String(rounded);
  return rounded.toFixed(3).replace(/\.?0+$/, '');
}

export function formatResultSummary(
  result: LinearInchesResult,
  pageUrl: string
): string {
  return [
    'Linear Inches Calculator — Omega Calculators',
    '',
    `Length: ${formatLinearInches(result.lengthInches)} in`,
    `Width: ${formatLinearInches(result.widthInches)} in`,
    `Height: ${formatLinearInches(result.heightInches)} in`,
    `Total linear inches: ${formatLinearInches(result.totalLinearInches)} in`,
    `Total (cm): ${formatLinearInches(result.totalLinearCm)} cm`,
    result.vs62Label,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
