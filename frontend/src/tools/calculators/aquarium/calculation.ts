import {
  CM3_PER_LITER,
  CM_PER,
  DISCLAIMER,
  LITERS_PER_M3,
  LITERS_PER_UK_GAL,
  LITERS_PER_US_GAL,
  MODEL_NOTE,
  VOLUME_UNITS,
  shapeLabel,
  type AquariumInput,
  type AquariumResult,
  type AquariumShape,
  type LengthUnit,
  type VolumeUnit,
} from './types';

export function toCm(value: number, unit: LengthUnit): number {
  return value * CM_PER[unit];
}

export function fromCm(valueCm: number, unit: LengthUnit): number {
  return valueCm / CM_PER[unit];
}

export function reexpressLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  if (from === to) return value;
  return fromCm(toCm(value, from), to);
}

/** Circular segment area from chord length and sagitta (cm²). */
export function circularSegmentAreaCm2(
  chordCm: number,
  sagittaCm: number
): number {
  if (!(chordCm > 0) || !(sagittaCm > 0)) {
    throw new Error('Invalid segment');
  }
  const half = chordCm / 2;
  const r = (sagittaCm * sagittaCm + half * half) / (2 * sagittaCm);
  const cosArg = (r - sagittaCm) / r;
  if (cosArg < -1 || cosArg > 1) {
    throw new Error('Invalid segment geometry');
  }
  const theta = 2 * Math.acos(cosArg);
  return (r * r * (theta - Math.sin(theta))) / 2;
}

export function litersFromCm3(cm3: number): number {
  return cm3 / CM3_PER_LITER;
}

export function convertLiters(liters: number, unit: VolumeUnit): number {
  switch (unit) {
    case 'L':
      return liters;
    case 'cm3':
      return liters * CM3_PER_LITER;
    case 'm3':
      return liters / LITERS_PER_M3;
    case 'us-gal':
      return liters / LITERS_PER_US_GAL;
    case 'uk-gal':
      return liters / LITERS_PER_UK_GAL;
    default: {
      const _exhaustive: never = unit;
      return _exhaustive;
    }
  }
}

export function formatVolume(value: number, unit: VolumeUnit): string {
  const rounded = Math.round(value * 100) / 100;
  const label =
    VOLUME_UNITS.find((u) => u.id === unit)?.label.split(' (')[0] ?? unit;
  return `${rounded.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${unit === 'cm3' ? 'cm³' : unit === 'm3' ? 'm³' : unit === 'us-gal' ? 'US gal' : unit === 'uk-gal' ? 'Imp gal' : 'L'} (${label})`;
}

export function formatDisplayVolume(value: number, unit: VolumeUnit): string {
  const rounded = Math.round(value * 100) / 100;
  const suffix =
    unit === 'cm3'
      ? 'cm³'
      : unit === 'm3'
        ? 'm³'
        : unit === 'us-gal'
          ? 'US gal'
          : unit === 'uk-gal'
            ? 'Imp gal'
            : 'L';
  return `${rounded.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${suffix}`;
}

function parsePositive(raw: string): number {
  const n = Number(String(raw).trim());
  if (!Number.isFinite(n) || n <= 0) throw new Error('Invalid dimension');
  return n;
}

export function volumeCm3Rectangular(
  lengthCm: number,
  widthCm: number,
  heightCm: number
): number {
  return lengthCm * widthCm * heightCm;
}

export function volumeCm3Cube(sideCm: number): number {
  return sideCm * sideCm * sideCm;
}

export function volumeCm3Cylinder(radiusCm: number, heightCm: number): number {
  return Math.PI * radiusCm * radiusCm * heightCm;
}

export function volumeCm3HalfCylinder(
  radiusCm: number,
  heightCm: number
): number {
  return volumeCm3Cylinder(radiusCm, heightCm) / 2;
}

export function volumeCm3QuarterCylinder(
  radiusCm: number,
  heightCm: number
): number {
  return volumeCm3Cylinder(radiusCm, heightCm) / 4;
}

/**
 * Bow-front: rectangular body L × (W − B) plus circular segment of chord L
 * and sagitta B, extruded by height H. Requires 0 < B < W.
 */
export function volumeCm3BowFront(
  lengthCm: number,
  widthCm: number,
  heightCm: number,
  bowDepthCm: number
): number {
  if (!(bowDepthCm < widthCm)) {
    throw new Error('Bow depth must be less than width');
  }
  const rectArea = lengthCm * (widthCm - bowDepthCm);
  const segment = circularSegmentAreaCm2(lengthCm, bowDepthCm);
  return (rectArea + segment) * heightCm;
}

/** Corner bow-front: quarter-circle footprint × height. */
export function volumeCm3CornerBowFront(
  radiusCm: number,
  heightCm: number
): number {
  return volumeCm3QuarterCylinder(radiusCm, heightCm);
}

export function calculateAquariumVolumeCm3(
  shape: AquariumShape,
  dims: {
    lengthCm?: number;
    widthCm?: number;
    heightCm?: number;
    sideCm?: number;
    radiusCm?: number;
    bowDepthCm?: number;
    cornerRadiusCm?: number;
  }
): number {
  switch (shape) {
    case 'rectangular':
      return volumeCm3Rectangular(
        dims.lengthCm!,
        dims.widthCm!,
        dims.heightCm!
      );
    case 'cube':
      return volumeCm3Cube(dims.sideCm!);
    case 'cylinder':
      return volumeCm3Cylinder(dims.radiusCm!, dims.heightCm!);
    case 'half-cylinder':
      return volumeCm3HalfCylinder(dims.radiusCm!, dims.heightCm!);
    case 'quarter-cylinder':
      return volumeCm3QuarterCylinder(dims.radiusCm!, dims.heightCm!);
    case 'bow-front':
      return volumeCm3BowFront(
        dims.lengthCm!,
        dims.widthCm!,
        dims.heightCm!,
        dims.bowDepthCm!
      );
    case 'corner-bow-front':
      return volumeCm3CornerBowFront(dims.cornerRadiusCm!, dims.heightCm!);
    default: {
      const _exhaustive: never = shape;
      return _exhaustive;
    }
  }
}

export function calculateAquarium(input: AquariumInput): AquariumResult {
  const u = input.lengthUnit;
  const shape = input.shape;
  let volumeCm3 = 0;
  const formulaSteps: string[] = [];
  const dimensionSummary: string[] = [];

  const fmt = (n: number) =>
    n.toLocaleString('en-US', { maximumFractionDigits: 4 });

  if (shape === 'rectangular') {
    const L = toCm(parsePositive(input.length), u);
    const W = toCm(parsePositive(input.width), u);
    const H = toCm(parsePositive(input.height), u);
    volumeCm3 = volumeCm3Rectangular(L, W, H);
    dimensionSummary.push(
      `Length: ${fmt(Number(input.length))} ${u}`,
      `Width: ${fmt(Number(input.width))} ${u}`,
      `Height: ${fmt(Number(input.height))} ${u}`
    );
    formulaSteps.push(
      `V = L × W × H`,
      `${fmt(L)} × ${fmt(W)} × ${fmt(H)} = ${fmt(volumeCm3)} cm³`
    );
  } else if (shape === 'cube') {
    const a = toCm(parsePositive(input.side), u);
    volumeCm3 = volumeCm3Cube(a);
    dimensionSummary.push(`Side: ${fmt(Number(input.side))} ${u}`);
    formulaSteps.push(`V = a³`, `${fmt(a)}³ = ${fmt(volumeCm3)} cm³`);
  } else if (
    shape === 'cylinder' ||
    shape === 'half-cylinder' ||
    shape === 'quarter-cylinder'
  ) {
    const r = toCm(parsePositive(input.radius), u);
    const H = toCm(parsePositive(input.height), u);
    if (shape === 'cylinder') {
      volumeCm3 = volumeCm3Cylinder(r, H);
      formulaSteps.push(
        `V = π × r² × h`,
        `π × ${fmt(r)}² × ${fmt(H)} = ${fmt(volumeCm3)} cm³`
      );
    } else if (shape === 'half-cylinder') {
      volumeCm3 = volumeCm3HalfCylinder(r, H);
      formulaSteps.push(
        `V = π × r² × h / 2`,
        `π × ${fmt(r)}² × ${fmt(H)} / 2 = ${fmt(volumeCm3)} cm³`
      );
    } else {
      volumeCm3 = volumeCm3QuarterCylinder(r, H);
      formulaSteps.push(
        `V = π × r² × h / 4`,
        `π × ${fmt(r)}² × ${fmt(H)} / 4 = ${fmt(volumeCm3)} cm³`
      );
    }
    dimensionSummary.push(
      `Radius: ${fmt(Number(input.radius))} ${u}`,
      `Height: ${fmt(Number(input.height))} ${u}`
    );
  } else if (shape === 'bow-front') {
    const L = toCm(parsePositive(input.length), u);
    const W = toCm(parsePositive(input.width), u);
    const H = toCm(parsePositive(input.height), u);
    const B = toCm(parsePositive(input.bowDepth), u);
    volumeCm3 = volumeCm3BowFront(L, W, H, B);
    const segment = circularSegmentAreaCm2(L, B);
    const rectArea = L * (W - B);
    dimensionSummary.push(
      `Length: ${fmt(Number(input.length))} ${u}`,
      `Width: ${fmt(Number(input.width))} ${u}`,
      `Height: ${fmt(Number(input.height))} ${u}`,
      `Bow depth (sagitta): ${fmt(Number(input.bowDepth))} ${u}`
    );
    formulaSteps.push(
      `Rectangular area = L × (W − B) = ${fmt(rectArea)} cm²`,
      `Circular segment A = (r²/2)(θ − sin θ) = ${fmt(segment)} cm²`,
      `V = (A_rect + A_segment) × H = ${fmt(volumeCm3)} cm³`
    );
  } else {
    const r = toCm(parsePositive(input.cornerRadius), u);
    const H = toCm(parsePositive(input.height), u);
    volumeCm3 = volumeCm3CornerBowFront(r, H);
    dimensionSummary.push(
      `Corner radius: ${fmt(Number(input.cornerRadius))} ${u}`,
      `Height: ${fmt(Number(input.height))} ${u}`
    );
    formulaSteps.push(
      `Footprint = π r² / 4`,
      `V = (π × ${fmt(r)}² / 4) × ${fmt(H)} = ${fmt(volumeCm3)} cm³`
    );
  }

  if (!Number.isFinite(volumeCm3) || volumeCm3 <= 0) {
    throw new Error('Invalid volume');
  }

  const volumeLiters = litersFromCm3(volumeCm3);
  const displayVolume = convertLiters(volumeLiters, input.volumeUnit);
  const equivalents = VOLUME_UNITS.map((vu) => ({
    unit: vu.id,
    label: vu.label,
    value: Math.round(convertLiters(volumeLiters, vu.id) * 100) / 100,
  }));

  formulaSteps.push(
    `→ ${formatDisplayVolume(volumeLiters, 'L')} geometric capacity`
  );

  return {
    shape,
    shapeLabel: shapeLabel(shape),
    volumeCm3,
    volumeLiters,
    displayVolume,
    displayLabel: formatDisplayVolume(displayVolume, input.volumeUnit),
    volumeUnit: input.volumeUnit,
    equivalents,
    formulaSteps,
    dimensionSummary,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AquariumResult,
  pageUrl: string
): string {
  return [
    'Aquarium Calculator',
    `Shape: ${result.shapeLabel}`,
    ...result.dimensionSummary,
    `Volume: ${result.displayLabel}`,
    pageUrl,
  ].join('\n');
}
