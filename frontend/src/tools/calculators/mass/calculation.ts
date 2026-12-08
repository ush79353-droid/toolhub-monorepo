/**
 * Mass from density × volume with SI normalization.
 * m = ρ × V  (ρ in kg/m³, V in m³ → m in kg)
 */

import {
  DENSITY_UNIT_SHORT,
  DISCLAIMER,
  MASS_UNIT_SHORT,
  MODEL_NOTE,
  VOLUME_UNIT_SHORT,
  type DensityUnit,
  type MassInput,
  type MassOutputUnit,
  type MassResult,
  type VolumeUnit,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

/** Factors converting density unit → kg/m³ */
const DENSITY_TO_KG_M3: Record<DensityUnit, number> = {
  kg_m3: 1,
  g_cm3: 1000,
  g_m3: 0.001,
  kg_L: 1000,
  g_mL: 1000,
  mg_cm3: 1,
  lb_ft3: 16.018463,
  lb_in3: 27679.9047,
};

/**
 * Factors converting volume unit → m³.
 * Imperial/US factors match brief inverses of m³≈35.3147 ft³, etc.
 */
const VOLUME_TO_M3: Record<VolumeUnit, number> = {
  m3: 1,
  cm3: 1e-6,
  mm3: 1e-9,
  L: 1e-3,
  mL: 1e-6,
  ft3: 1 / 35.3147,
  in3: 1 / 61023.7441,
  gal: 1 / 264.172,
  yd3: 1 / 1.30795,
};

/** Factors converting kg → output unit */
const KG_TO_MASS: Record<MassOutputUnit, number> = {
  kg: 1,
  g: 1000,
  mg: 1_000_000,
  t: 0.001,
  lb: 2.20462262,
  oz: 35.2739619,
  st: 0.157473,
};

export function convertDensityToBase(
  value: number,
  unit: DensityUnit,
): number {
  return value * DENSITY_TO_KG_M3[unit];
}

export function convertVolumeToBase(value: number, unit: VolumeUnit): number {
  return value * VOLUME_TO_M3[unit];
}

export function convertMassFromBase(
  massKg: number,
  unit: MassOutputUnit,
): number {
  return massKg * KG_TO_MASS[unit];
}

export function convertMassToBase(
  value: number,
  unit: MassOutputUnit,
): number {
  return value / KG_TO_MASS[unit];
}

export function convertDensityFromBase(
  kgPerM3: number,
  unit: DensityUnit,
): number {
  return kgPerM3 / DENSITY_TO_KG_M3[unit];
}

export function convertVolumeFromBase(
  m3: number,
  unit: VolumeUnit,
): number {
  return m3 / VOLUME_TO_M3[unit];
}

export function formatMassValue(value: number, digits = 8): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0)) return '0';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-6 || abs >= 1e10)) {
    return value.toExponential(6);
  }
  const rounded = Number(value.toPrecision(digits));
  return String(rounded);
}

function assertFinite(n: number, label: string): number {
  if (!Number.isFinite(n)) {
    throw new Error(`${label} is not a finite value.`);
  }
  return n;
}

function assertPositive(n: number, label: string): number {
  if (!(n > 0)) {
    throw new Error(`${label} must be greater than zero.`);
  }
  return n;
}

export function calculateMass(args: {
  density: number;
  densityUnit: DensityUnit;
  volume: number;
  volumeUnit: VolumeUnit;
  massUnit: MassOutputUnit;
}): MassResult {
  const densityInput = assertPositive(
    assertFinite(args.density, 'Density'),
    'Density',
  );
  const volumeInput = assertPositive(
    assertFinite(args.volume, 'Volume'),
    'Volume',
  );

  const densityKgPerM3 = assertFinite(
    convertDensityToBase(densityInput, args.densityUnit),
    'Density',
  );
  const volumeM3 = assertFinite(
    convertVolumeToBase(volumeInput, args.volumeUnit),
    'Volume',
  );
  const massKg = assertFinite(densityKgPerM3 * volumeM3, 'Mass');
  if (!(massKg > 0) || !Number.isFinite(massKg)) {
    throw new Error('Calculation produced an invalid mass.');
  }

  const massDisplay = assertFinite(
    convertMassFromBase(massKg, args.massUnit),
    'Mass',
  );

  const dShort = DENSITY_UNIT_SHORT[args.densityUnit];
  const vShort = VOLUME_UNIT_SHORT[args.volumeUnit];
  const mShort = MASS_UNIT_SHORT[args.massUnit];

  const breakdown = [
    'Formula: m = ρ × V',
    `Substitution: m = ${formatMassValue(densityInput)} ${dShort} × ${formatMassValue(volumeInput)} ${vShort}`,
    `Normalized: ρ = ${formatMassValue(densityKgPerM3)} kg/m³, V = ${formatMassValue(volumeM3)} m³`,
    `m = ${formatMassValue(densityKgPerM3)} × ${formatMassValue(volumeM3)} = ${formatMassValue(massKg)} kg`,
    `Result: ${formatMassValue(massDisplay)} ${mShort}`,
  ].join('\n');

  return {
    densityInput,
    densityUnit: args.densityUnit,
    volumeInput,
    volumeUnit: args.volumeUnit,
    densityKgPerM3,
    volumeM3,
    massKg,
    massDisplay,
    massUnit: args.massUnit,
    formulaUsed: 'm = ρ × V',
    breakdown,
    summaryText: `Mass: ${formatMassValue(massDisplay)} ${mShort}`,
  };
}

export function formatResultSummary(
  result: MassResult,
  pageUrl: string,
): string {
  return [
    'Mass Calculator',
    `Formula: ${result.formulaUsed}`,
    result.breakdown,
    pageUrl,
  ].join('\n');
}

export function rescaleDensity(
  value: number,
  from: DensityUnit,
  to: DensityUnit,
): number {
  return convertDensityFromBase(convertDensityToBase(value, from), to);
}

export function rescaleVolume(
  value: number,
  from: VolumeUnit,
  to: VolumeUnit,
): number {
  return convertVolumeFromBase(convertVolumeToBase(value, from), to);
}

export function inputHasAnyValue(input: MassInput): boolean {
  return input.density.trim() !== '' || input.volume.trim() !== '';
}
