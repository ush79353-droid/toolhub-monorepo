/**
 * Pure clay-shrinkage engine — centimeters / cm³ internally.
 */

import {
  MODEL_NOTE,
  type CalcMode,
  type ClayPreset,
  type ClayShrinkageResult,
  type DimensionTriplet,
  type LengthUnit,
  type TestTileResult,
} from './types';

export const CM_PER_MM = 0.1;
export const CM_PER_M = 100;
export const CM_PER_IN = 2.54;
export const CM_PER_FT = 30.48;

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function toCm(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'mm':
      return value * CM_PER_MM;
    case 'cm':
      return value;
    case 'm':
      return value * CM_PER_M;
    case 'in':
      return value * CM_PER_IN;
    case 'ft':
      return value * CM_PER_FT;
    default:
      return NaN;
  }
}

export function fromCm(cm: number, unit: LengthUnit): number {
  if (!Number.isFinite(cm)) return NaN;
  switch (unit) {
    case 'mm':
      return cm / CM_PER_MM;
    case 'cm':
      return cm;
    case 'm':
      return cm / CM_PER_M;
    case 'in':
      return cm / CM_PER_IN;
    case 'ft':
      return cm / CM_PER_FT;
    default:
      return NaN;
  }
}

/** Convert display value when switching units (preserve physical quantity). */
export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  return fromCm(toCm(value, from), to);
}

export function remainingFactor(shrinkagePct: number): number {
  return 1 - shrinkagePct / 100;
}

export function finalFromOriginal(
  original: number,
  shrinkagePct: number
): number {
  return original * remainingFactor(shrinkagePct);
}

export function originalFromFinal(
  final: number,
  shrinkagePct: number
): number {
  const f = remainingFactor(shrinkagePct);
  if (f <= 0) return NaN;
  return final / f;
}

export function linearReduction(original: number, final: number): number {
  return original - final;
}

export function linearShrinkagePct(
  original: number,
  final: number
): number {
  if (original === 0) return NaN;
  return ((original - final) / original) * 100;
}

export function volumeCm3(dims: DimensionTriplet): number {
  return dims.length * dims.width * dims.height;
}

export function estimatedFinalVolume(
  originalVolume: number,
  shrinkagePct: number
): number {
  const f = remainingFactor(shrinkagePct);
  return originalVolume * f * f * f;
}

export function volumetricShrinkagePct(shrinkagePct: number): number {
  const f = remainingFactor(shrinkagePct);
  return (1 - f * f * f) * 100;
}

/**
 * Combined drying + firing linear shrinkage (multiplicative).
 * Firing % is relative to the dried dimension.
 */
export function combinedStageShrinkage(
  dryingPct: number,
  firingPct: number
): number {
  const remain =
    remainingFactor(dryingPct) * remainingFactor(firingPct);
  return (1 - remain) * 100;
}

export function measureTestTile(args: {
  original: number;
  dried: number;
  fired: number;
}): TestTileResult {
  const { original, dried, fired } = args;
  const notes: string[] = [];

  const dryingShrinkagePct = linearShrinkagePct(original, dried);
  const firingShrinkagePct = linearShrinkagePct(dried, fired);
  const totalShrinkagePct = linearShrinkagePct(original, fired);

  if (dried > original) {
    notes.push(
      'Dried length is larger than original — possible expansion, swelling, or measurement error.'
    );
  }
  if (fired > dried) {
    notes.push(
      'Fired length is larger than dried — possible expansion, bloating, or measurement error.'
    );
  }
  if (fired > original) {
    notes.push(
      'Fired length exceeds original — unusual for typical pottery shrinkage; verify measurements.'
    );
  }

  return {
    dryingShrinkagePct: roundN(dryingShrinkagePct, 6),
    firingShrinkagePct: roundN(firingShrinkagePct, 6),
    totalShrinkagePct: roundN(totalShrinkagePct, 6),
    notes,
  };
}

export function mapTriplet(
  dims: DimensionTriplet,
  map: (n: number) => number
): DimensionTriplet {
  return {
    length: map(dims.length),
    height: map(dims.height),
    width: map(dims.width),
  };
}

export function calculateClayShrinkage(args: {
  mode: CalcMode;
  lengthCm: number;
  heightCm: number;
  widthCm: number;
  shrinkagePct: number;
  unit: LengthUnit;
  clayPreset: ClayPreset;
  stagesApplied: boolean;
  combinedFromStages: number | null;
  testTile: TestTileResult | null;
}): ClayShrinkageResult {
  const { mode, shrinkagePct, unit, clayPreset } = args;
  const factor = remainingFactor(shrinkagePct);

  let original: DimensionTriplet;
  let final: DimensionTriplet;

  const inputDims: DimensionTriplet = {
    length: args.lengthCm,
    height: args.heightCm,
    width: args.widthCm,
  };

  if (mode === 'originalToFinal') {
    original = inputDims;
    final = mapTriplet(original, (d) => finalFromOriginal(d, shrinkagePct));
  } else {
    final = inputDims;
    original = mapTriplet(final, (d) => originalFromFinal(d, shrinkagePct));
  }

  const reduction: DimensionTriplet = {
    length: linearReduction(original.length, final.length),
    height: linearReduction(original.height, final.height),
    width: linearReduction(original.width, final.width),
  };

  const originalVolumeCm3 = volumeCm3(original);
  const finalVolumeCm3 = estimatedFinalVolume(
    originalVolumeCm3,
    shrinkagePct
  );
  const volumeReductionCm3 = originalVolumeCm3 - finalVolumeCm3;

  return {
    mode,
    unit,
    linearShrinkagePct: shrinkagePct,
    remainingFactor: factor,
    original: mapTriplet(original, (n) => roundN(n, 8)),
    final: mapTriplet(final, (n) => roundN(n, 8)),
    reduction: mapTriplet(reduction, (n) => roundN(n, 8)),
    originalVolumeCm3: roundN(originalVolumeCm3, 8),
    finalVolumeCm3: roundN(finalVolumeCm3, 8),
    volumeReductionCm3: roundN(volumeReductionCm3, 8),
    volumetricShrinkagePct: roundN(
      volumetricShrinkagePct(shrinkagePct),
      8
    ),
    combinedFromStages: args.combinedFromStages,
    stagesApplied: args.stagesApplied,
    testTile: args.testTile,
    modelNote: MODEL_NOTE,
    clayPreset,
  };
}

export function formatLength(
  cm: number,
  unit: LengthUnit,
  digits = 2
): string {
  const v = fromCm(cm, unit);
  if (!Number.isFinite(v)) return '—';
  const rounded = roundN(v, digits);
  return `${rounded} ${unit}`;
}

export function formatVolumeCm3(cm3: number, digits = 2): string {
  if (!Number.isFinite(cm3)) return '—';
  return `${roundN(cm3, digits)} cm³`;
}

export function formatResultSummary(
  result: ClayShrinkageResult,
  pageUrl: string
): string {
  const modeLabel =
    result.mode === 'originalToFinal'
      ? 'Original → Final'
      : 'Final → Original';
  const lines = [
    'Clay Shrinkage Calculator',
    'Omega Calculators',
    '',
    `Mode: ${modeLabel}`,
    `Linear shrinkage: ${roundN(result.linearShrinkagePct, 2)}%`,
    `Unit: ${result.unit}`,
    '',
    `Original L×W×H: ${formatLength(result.original.length, result.unit)} × ${formatLength(result.original.width, result.unit)} × ${formatLength(result.original.height, result.unit)}`,
    `Final L×W×H: ${formatLength(result.final.length, result.unit)} × ${formatLength(result.final.width, result.unit)} × ${formatLength(result.final.height, result.unit)}`,
    `Volume: ${formatVolumeCm3(result.originalVolumeCm3)} → ${formatVolumeCm3(result.finalVolumeCm3)} (${roundN(result.volumetricShrinkagePct, 1)}% volumetric)`,
    '',
    result.modelNote,
    '',
    pageUrl,
  ];
  return lines.join('\n');
}
