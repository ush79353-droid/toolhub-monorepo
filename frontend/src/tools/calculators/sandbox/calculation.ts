import {
  AGE_OPTIONS,
  DISCLAIMER,
  MODEL_NOTE,
  SHAPE_OPTIONS,
  type LengthUnit,
  type SandboxResult,
  type SandboxShape,
  type VolumeUnit,
  type WeightUnit,
} from './types';

const CM_PER_IN = 2.54;
const IN_PER_FT = 12;
const IN_PER_M = 100 / CM_PER_IN;
const LB_PER_KG = 2.2046226218;

export function lengthToInches(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'in':
      return value;
    case 'cm':
      return value / CM_PER_IN;
    case 'ft':
      return value * IN_PER_FT;
    case 'm':
      return value * IN_PER_M;
    default: {
      const _e: never = unit;
      throw new Error(`Invalid length unit: ${_e}`);
    }
  }
}

export function inchesToLength(inches: number, unit: LengthUnit): number {
  switch (unit) {
    case 'in':
      return inches;
    case 'cm':
      return inches * CM_PER_IN;
    case 'ft':
      return inches / IN_PER_FT;
    case 'm':
      return inches / IN_PER_M;
    default: {
      const _e: never = unit;
      throw new Error(`Invalid length unit: ${_e}`);
    }
  }
}

export function formatMeasure(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  let d = digits;
  if (abs >= 1000) d = 1;
  else if (abs < 1) d = 4;
  const f = 10 ** d;
  return String(Math.round(n * f) / f);
}

/** Regular polygon / circle base areas in square inches. */
export function calculateBaseAreaIn2(params: {
  shape: SandboxShape;
  radiusIn: number;
  lengthIn: number;
  widthIn: number;
  sideIn: number;
  areaIn2: number;
}): number {
  const { shape, radiusIn, lengthIn, widthIn, sideIn, areaIn2 } = params;
  switch (shape) {
    case 'round':
      return Math.PI * radiusIn * radiusIn;
    case 'rect':
      return lengthIn * widthIn;
    case 'pentagon': {
      // A = 5 s² / (4 tan(π/5))
      return (5 * sideIn * sideIn) / (4 * Math.tan(Math.PI / 5));
    }
    case 'hexagon':
      // A = (3√3 / 2) s²
      return (3 * Math.sqrt(3) * sideIn * sideIn) / 2;
    case 'custom':
      return areaIn2;
    default: {
      const _e: never = shape;
      throw new Error(`Unknown shape: ${_e}`);
    }
  }
}

export function calculateSandboxVolumeIn3(
  baseAreaIn2: number,
  depthIn: number
): number {
  return baseAreaIn2 * depthIn;
}

export function calculateSandMassLb(
  volumeIn3: number,
  densityLbPerIn3: number
): number {
  return volumeIn3 * densityLbPerIn3;
}

export function calculateSandbagCount(
  sandMassLb: number,
  bagWeightLb: number
): number {
  if (!(bagWeightLb > 0) || !(sandMassLb >= 0)) {
    throw new Error('Invalid bag calculation inputs.');
  }
  return Math.ceil(sandMassLb / bagWeightLb);
}

export function volumeIn3ToDisplay(
  volumeIn3: number,
  unit: VolumeUnit
): number {
  switch (unit) {
    case 'in3':
      return volumeIn3;
    case 'ft3':
      return volumeIn3 / (IN_PER_FT ** 3);
    case 'm3':
      return volumeIn3 / (IN_PER_M ** 3);
    default: {
      const _e: never = unit;
      throw new Error(`Invalid volume unit: ${_e}`);
    }
  }
}

export function massLbToDisplay(massLb: number, unit: WeightUnit): number {
  return unit === 'lb' ? massLb : massLb / LB_PER_KG;
}

export function areaToIn2(
  area: number,
  unit: 'ft2' | 'm2' | 'in2'
): number {
  switch (unit) {
    case 'in2':
      return area;
    case 'ft2':
      return area * IN_PER_FT * IN_PER_FT;
    case 'm2':
      return area * IN_PER_M * IN_PER_M;
    default: {
      const _e: never = unit;
      throw new Error(`Invalid area unit: ${_e}`);
    }
  }
}

export function generateSandboxResult(params: {
  shape: SandboxShape;
  ageBand: SandboxResult['ageBand'];
  depthInches: number;
  depthUnit: LengthUnit;
  radiusIn: number;
  lengthIn: number;
  widthIn: number;
  sideIn: number;
  areaIn2: number;
  densityLbPerIn3: number;
  bagWeightLb: number;
  volumeUnit: VolumeUnit;
  weightUnit: WeightUnit;
}): SandboxResult {
  const baseAreaIn2 = calculateBaseAreaIn2(params);
  const volumeIn3 = calculateSandboxVolumeIn3(baseAreaIn2, params.depthInches);
  const sandMassLb = calculateSandMassLb(volumeIn3, params.densityLbPerIn3);
  const bagsNeeded = calculateSandbagCount(sandMassLb, params.bagWeightLb);
  const volDisp = volumeIn3ToDisplay(volumeIn3, params.volumeUnit);
  const massDisp = massLbToDisplay(sandMassLb, params.weightUnit);

  if (
    ![baseAreaIn2, volumeIn3, sandMassLb, bagsNeeded, volDisp, massDisp].every(
      Number.isFinite
    )
  ) {
    throw new Error('Non-finite sandbox result.');
  }

  return {
    shape: params.shape,
    shapeLabel:
      SHAPE_OPTIONS.find((s) => s.id === params.shape)?.label ?? params.shape,
    ageBand: params.ageBand,
    ageLabel:
      AGE_OPTIONS.find((a) => a.id === params.ageBand)?.label ??
      params.ageBand,
    depthInches: params.depthInches,
    depthDisplay: formatMeasure(
      inchesToLength(params.depthInches, params.depthUnit)
    ),
    depthUnit: params.depthUnit,
    baseAreaIn2,
    volumeIn3,
    volumeDisplay: formatMeasure(volDisp),
    volumeUnit: params.volumeUnit,
    sandMassLb,
    sandMassDisplay: formatMeasure(massDisp),
    weightUnit: params.weightUnit,
    densityLbPerIn3: params.densityLbPerIn3,
    bagWeightLb: params.bagWeightLb,
    bagsNeeded,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SandboxResult,
  pageUrl: string
): string {
  const volLabel =
    result.volumeUnit === 'ft3'
      ? 'ft³'
      : result.volumeUnit === 'm3'
        ? 'm³'
        : 'in³';
  return [
    'Sandbox Calculator',
    `Shape: ${result.shapeLabel}`,
    `Age: ${result.ageLabel}`,
    `Depth: ${result.depthDisplay} ${result.depthUnit}`,
    `Volume: ${result.volumeDisplay} ${volLabel}`,
    `Sand: ${result.sandMassDisplay} ${result.weightUnit}`,
    `Bags (${result.bagWeightLb} lb): ${result.bagsNeeded}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
