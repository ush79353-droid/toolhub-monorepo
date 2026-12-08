/**
 * Concrete Calculator — five independent geometric volume engines.
 *
 * Curb: non-overlapping L-section A = curbDepth×curbHeight + gutterWidth×flagThickness.
 * Stairs: V_steps = w×run×rise×N(N+1)/2; V_platform = w×platformDepth×(rise×N).
 */

import {
  CURB_FORMULA_NOTE,
  DISCLAIMER,
  MODEL_NOTE,
  STAIRS_FORMULA_NOTE,
  type ConcreteVolumeResult,
  type CurbInput,
  type CylinderInput,
  type ModuleId,
  type SlabInput,
  type StairsInput,
  type TubeInput,
  type VolumeExtras,
} from './types';
import { formatNum, fromM3, toMeters, type LengthUnit } from './units';

function parsePositive(raw: string, label: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || !(n > 0)) {
    throw new Error(`Enter a positive ${label}.`);
  }
  return n;
}

function parseNonNeg(raw: string, label: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`Enter a non-negative ${label}.`);
  }
  return n;
}

function parseQuantity(raw: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || !(n > 0) || !Number.isInteger(n)) {
    throw new Error('Quantity must be a positive whole number.');
  }
  return n;
}

function parseRisers(raw: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || !(n > 0) || !Number.isInteger(n)) {
    throw new Error('Number of risers must be a positive whole number.');
  }
  return n;
}

function applyExtras(
  volumeM3: number,
  extras: VolumeExtras,
): Pick<
  ConcreteVolumeResult,
  'weightKg' | 'densityKgM3' | 'densityNote' | 'bags' | 'bagYieldM3'
> {
  let weightKg: number | null = null;
  let densityKgM3: number | null = null;
  let densityNote: string | null = null;
  let bags: number | null = null;
  let bagYieldM3: number | null = null;

  if (extras.densityKgM3.trim() !== '') {
    const d = Number(extras.densityKgM3);
    if (!Number.isFinite(d) || !(d > 0)) {
      throw new Error('Density must be a positive kg/m³ value.');
    }
    densityKgM3 = d;
    weightKg = volumeM3 * d;
    densityNote = `Assumed density ${formatNum(d, 2)} kg/m³ (user-supplied).`;
  }

  if (extras.bagYieldM3.trim() !== '') {
    const y = Number(extras.bagYieldM3);
    if (!Number.isFinite(y) || !(y > 0)) {
      throw new Error('Bag yield must be a positive m³ value.');
    }
    bagYieldM3 = y;
    bags = Math.ceil(volumeM3 / y - 1e-12);
  }

  return { weightKg, densityKgM3, densityNote, bags, bagYieldM3 };
}

function packResult(args: {
  moduleId: ModuleId;
  moduleLabel: string;
  volumeOneM3: number;
  quantity: number;
  formula: string;
  details: string[];
  crossSectionM2: number | null;
  extras: VolumeExtras;
}): ConcreteVolumeResult {
  const volumeM3 = args.volumeOneM3 * args.quantity;
  if (!(volumeM3 >= 0) || !Number.isFinite(volumeM3)) {
    throw new Error('Invalid concrete volume.');
  }
  const volumeFt3 = fromM3(volumeM3, 'ft3');
  const volumeYd3 = fromM3(volumeM3, 'yd3');
  const volumeL = fromM3(volumeM3, 'L');
  const extras = applyExtras(volumeM3, args.extras);
  const primaryValue = `${formatNum(volumeM3, 4)} m³`;

  const summaryText = [
    `Concrete Calculator — ${args.moduleLabel}`,
    ...args.details,
    `Formula: ${args.formula}`,
    `Volume per structure: ${formatNum(args.volumeOneM3, 6)} m³`,
    `Quantity: ${args.quantity}`,
    `Total volume: ${primaryValue}`,
    `Cubic feet: ${formatNum(volumeFt3, 4)} ft³`,
    `Cubic yards: ${formatNum(volumeYd3, 4)} yd³`,
    `Liters: ${formatNum(volumeL, 2)} L`,
    extras.weightKg != null
      ? `Estimated weight: ${formatNum(extras.weightKg, 2)} kg`
      : '',
    extras.densityNote ?? '',
    extras.bags != null
      ? `Bags (ceil): ${extras.bags} @ ${formatNum(extras.bagYieldM3!, 6)} m³/bag`
      : '',
    '',
    MODEL_NOTE,
    DISCLAIMER,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    moduleId: args.moduleId,
    moduleLabel: args.moduleLabel,
    volumeOneM3: args.volumeOneM3,
    quantity: args.quantity,
    volumeM3,
    volumeFt3,
    volumeYd3,
    volumeL,
    formula: args.formula,
    details: args.details,
    crossSectionM2: args.crossSectionM2,
    ...extras,
    primaryLabel: 'Total concrete volume',
    primaryValue,
    summaryText,
  };
}

export function calculateSlabVolume(
  lengthM: number,
  widthM: number,
  heightM: number,
): number {
  if (!(lengthM > 0) || !(widthM > 0) || !(heightM > 0)) {
    throw new Error('Slab dimensions must be positive.');
  }
  return lengthM * widthM * heightM;
}

export function calculateCylinderVolume(
  diameterM: number,
  heightM: number,
): number {
  if (!(diameterM > 0) || !(heightM > 0)) {
    throw new Error('Cylinder dimensions must be positive.');
  }
  const r = diameterM / 2;
  return Math.PI * r * r * heightM;
}

export function calculateCircularTubeVolume(
  outerDiameterM: number,
  innerDiameterM: number,
  heightM: number,
): number {
  if (!(outerDiameterM > 0) || !(heightM > 0)) {
    throw new Error('Outer diameter and height must be positive.');
  }
  if (!(innerDiameterM >= 0)) {
    throw new Error('Inner diameter must be non-negative.');
  }
  if (!(innerDiameterM < outerDiameterM)) {
    throw new Error('Inner diameter must be smaller than outer diameter.');
  }
  const R = outerDiameterM / 2;
  const r = innerDiameterM / 2;
  return Math.PI * heightM * (R * R - r * r);
}

/**
 * Non-overlapping L-section: stem + gutter flag only (flag under curb omitted).
 * A = curbDepth×curbHeight + gutterWidth×flagThickness.
 */
export function calculateCurbGutterVolume(
  curbDepthM: number,
  gutterWidthM: number,
  curbHeightM: number,
  flagThicknessM: number,
  lengthM: number,
): { areaM2: number; volumeM3: number } {
  if (
    !(curbDepthM > 0) ||
    !(gutterWidthM > 0) ||
    !(curbHeightM > 0) ||
    !(flagThicknessM > 0) ||
    !(lengthM > 0)
  ) {
    throw new Error('Curb and gutter dimensions must be positive.');
  }
  const a1 = curbDepthM * curbHeightM;
  const a2 = gutterWidthM * flagThicknessM;
  const areaM2 = a1 + a2;
  return { areaM2, volumeM3: areaM2 * lengthM };
}

/**
 * Calculator.net stepped stairs + supporting platform slab thickness.
 * V_steps = width×run×rise×N(N+1)/2
 * V_platform = width×platformDepth×(rise×N)
 */
export function calculateStairVolume(
  runM: number,
  riseM: number,
  widthM: number,
  platformDepthM: number,
  risers: number,
): { stepsM3: number; platformM3: number; volumeM3: number; heightM: number } {
  if (
    !(runM > 0) ||
    !(riseM > 0) ||
    !(widthM > 0) ||
    !(platformDepthM > 0) ||
    !(risers > 0) ||
    !Number.isInteger(risers)
  ) {
    throw new Error('Stair dimensions and riser count must be positive.');
  }
  const stepsM3 =
    (widthM * runM * riseM * risers * (risers + 1)) / 2;
  const heightM = riseM * risers;
  const platformM3 = widthM * platformDepthM * heightM;
  return {
    stepsM3,
    platformM3,
    volumeM3: stepsM3 + platformM3,
    heightM,
  };
}

export function calculateConcreteWeight(
  volumeM3: number,
  densityKgM3: number,
): number {
  if (!(volumeM3 >= 0) || !(densityKgM3 > 0)) {
    throw new Error('Volume ≥ 0 and density > 0 required.');
  }
  return volumeM3 * densityKgM3;
}

export function calculateBagQuantity(
  volumeM3: number,
  bagYieldM3: number,
): number {
  if (!(volumeM3 >= 0) || !(bagYieldM3 > 0)) {
    throw new Error('Volume ≥ 0 and bag yield > 0 required.');
  }
  return Math.ceil(volumeM3 / bagYieldM3 - 1e-12);
}

function dim(v: number, u: LengthUnit): string {
  return `${formatNum(v, 4)} ${u}`;
}

export function calculateSlab(input: SlabInput): ConcreteVolumeResult {
  const length = parsePositive(input.length, 'length');
  const width = parsePositive(input.width, 'width');
  const height = parsePositive(input.height, 'thickness/height');
  const quantity = parseQuantity(input.quantity);
  const lengthM = toMeters(length, input.lengthUnit);
  const widthM = toMeters(width, input.widthUnit);
  const heightM = toMeters(height, input.heightUnit);
  const volumeOneM3 = calculateSlabVolume(lengthM, widthM, heightM);
  return packResult({
    moduleId: 'slab',
    moduleLabel: 'Slabs, Square Footings, or Walls',
    volumeOneM3,
    quantity,
    formula: 'V = L × W × h × quantity',
    details: [
      `Length: ${dim(length, input.lengthUnit)}`,
      `Width: ${dim(width, input.widthUnit)}`,
      `Thickness/height: ${dim(height, input.heightUnit)}`,
    ],
    crossSectionM2: null,
    extras: input,
  });
}

export function calculateCylinder(input: CylinderInput): ConcreteVolumeResult {
  const diameter = parsePositive(input.diameter, 'diameter');
  const height = parsePositive(input.height, 'depth/height');
  const quantity = parseQuantity(input.quantity);
  const diameterM = toMeters(diameter, input.diameterUnit);
  const heightM = toMeters(height, input.heightUnit);
  const volumeOneM3 = calculateCylinderVolume(diameterM, heightM);
  return packResult({
    moduleId: 'cylinder',
    moduleLabel: 'Hole, Column, or Round Footings',
    volumeOneM3,
    quantity,
    formula: 'V = π × (d/2)² × h × quantity',
    details: [
      `Diameter: ${dim(diameter, input.diameterUnit)}`,
      `Depth/height: ${dim(height, input.heightUnit)}`,
    ],
    crossSectionM2: null,
    extras: input,
  });
}

export function calculateTube(input: TubeInput): ConcreteVolumeResult {
  const outer = parsePositive(input.outerDiameter, 'outer diameter');
  const inner = parseNonNeg(input.innerDiameter, 'inner diameter');
  const height = parsePositive(input.height, 'length/height');
  const quantity = parseQuantity(input.quantity);
  const outerM = toMeters(outer, input.outerUnit);
  const innerM = toMeters(inner, input.innerUnit);
  const heightM = toMeters(height, input.heightUnit);
  const volumeOneM3 = calculateCircularTubeVolume(outerM, innerM, heightM);
  const solid = innerM === 0;
  return packResult({
    moduleId: 'tube',
    moduleLabel: 'Circular Slab or Tube',
    volumeOneM3,
    quantity,
    formula: solid
      ? 'V = π × (d1/2)² × h × quantity (solid slab)'
      : 'V = π × h × (R² − r²) × quantity',
    details: [
      `Outer diameter d1: ${dim(outer, input.outerUnit)}`,
      `Inner diameter d2: ${dim(inner, input.innerUnit)}`,
      `Length/height: ${dim(height, input.heightUnit)}`,
      solid ? 'Solid circular slab (inner diameter = 0)' : 'Hollow tube',
    ],
    crossSectionM2: null,
    extras: input,
  });
}

export function calculateCurb(input: CurbInput): ConcreteVolumeResult {
  const curbDepth = parsePositive(input.curbDepth, 'curb depth');
  const gutterWidth = parsePositive(input.gutterWidth, 'gutter width');
  const curbHeight = parsePositive(input.curbHeight, 'curb height');
  const flagThickness = parsePositive(input.flagThickness, 'flag thickness');
  const length = parsePositive(input.length, 'length');
  const quantity = parseQuantity(input.quantity);
  const { areaM2, volumeM3 } = calculateCurbGutterVolume(
    toMeters(curbDepth, input.curbDepthUnit),
    toMeters(gutterWidth, input.gutterWidthUnit),
    toMeters(curbHeight, input.curbHeightUnit),
    toMeters(flagThickness, input.flagThicknessUnit),
    toMeters(length, input.lengthUnit),
  );
  return packResult({
    moduleId: 'curb',
    moduleLabel: 'Curb and Gutter Barrier',
    volumeOneM3: volumeM3,
    quantity,
    formula: 'V = [(cd×ch) + (gw×ft)] × length × quantity',
    details: [
      `Curb depth: ${dim(curbDepth, input.curbDepthUnit)}`,
      `Gutter width: ${dim(gutterWidth, input.gutterWidthUnit)}`,
      `Curb height: ${dim(curbHeight, input.curbHeightUnit)}`,
      `Flag thickness: ${dim(flagThickness, input.flagThicknessUnit)}`,
      `Length: ${dim(length, input.lengthUnit)}`,
      `Cross-section: ${formatNum(areaM2, 6)} m²`,
      CURB_FORMULA_NOTE,
    ],
    crossSectionM2: areaM2,
    extras: input,
  });
}

export function calculateStairs(input: StairsInput): ConcreteVolumeResult {
  const run = parsePositive(input.run, 'run');
  const rise = parsePositive(input.rise, 'rise');
  const width = parsePositive(input.width, 'width');
  const platformDepth = parsePositive(input.platformDepth, 'platform depth');
  const risers = parseRisers(input.risers);
  const stair = calculateStairVolume(
    toMeters(run, input.runUnit),
    toMeters(rise, input.riseUnit),
    toMeters(width, input.widthUnit),
    toMeters(platformDepth, input.platformDepthUnit),
    risers,
  );
  return packResult({
    moduleId: 'stairs',
    moduleLabel: 'Stairs',
    volumeOneM3: stair.volumeM3,
    quantity: 1,
    formula: 'V = w·run·rise·N(N+1)/2 + w·platformDepth·(rise·N)',
    details: [
      `Run: ${dim(run, input.runUnit)}`,
      `Rise: ${dim(rise, input.riseUnit)}`,
      `Width: ${dim(width, input.widthUnit)}`,
      `Platform depth: ${dim(platformDepth, input.platformDepthUnit)}`,
      `Number of risers N: ${risers}`,
      `Stepped volume: ${formatNum(stair.stepsM3, 6)} m³`,
      `Platform volume: ${formatNum(stair.platformM3, 6)} m³`,
      `Total stair height: ${formatNum(stair.heightM, 4)} m`,
      STAIRS_FORMULA_NOTE,
    ],
    crossSectionM2: null,
    extras: input,
  });
}
