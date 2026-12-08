/**
 * Density three-way solver: ρ = m / V, V = m / ρ, m = ρ × V.
 */

import {
  DENSITY_UNIT_SHORT,
  DISCLAIMER,
  MASS_UNIT_SHORT,
  MODE_FORMULA,
  MODEL_NOTE,
  VOLUME_UNIT_SHORT,
  type DensityInput,
  type DensityMode,
  type DensityResult,
  type DensityUnit,
  type MassUnit,
  type VolumeUnit,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MASS_TO_KG: Record<MassUnit, number> = {
  kg: 1,
  g: 1e-3,
  mg: 1e-6,
  t: 1000,
  lb: 1 / 2.20462262,
  oz: 1 / 35.2739619,
  st: 1 / 0.157473,
};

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

const DENSITY_TO_KG_M3: Record<DensityUnit, number> = {
  kg_m3: 1,
  kg_cm3: 1_000_000,
  g_m3: 0.001,
  g_cm3: 1000,
  kg_L: 1000,
  g_L: 1,
  g_mL: 1000,
  lb_ft3: 16.018463,
  lb_in3: 27679.9047,
};

export function convertMassToBase(value: number, unit: MassUnit): number {
  return value * MASS_TO_KG[unit];
}

export function convertMassFromBase(kg: number, unit: MassUnit): number {
  return kg / MASS_TO_KG[unit];
}

export function convertVolumeToBase(value: number, unit: VolumeUnit): number {
  return value * VOLUME_TO_M3[unit];
}

export function convertVolumeFromBase(m3: number, unit: VolumeUnit): number {
  return m3 / VOLUME_TO_M3[unit];
}

export function convertDensityToBase(
  value: number,
  unit: DensityUnit,
): number {
  return value * DENSITY_TO_KG_M3[unit];
}

export function convertDensityFromBase(
  kgPerM3: number,
  unit: DensityUnit,
): number {
  return kgPerM3 / DENSITY_TO_KG_M3[unit];
}

export function formatDensityValue(value: number, digits = 8): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0)) return '0';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-6 || abs >= 1e10)) {
    return value.toExponential(6);
  }
  return String(Number(value.toPrecision(digits)));
}

function assertFinite(n: number, label: string): number {
  if (!Number.isFinite(n)) throw new Error(`${label} is not a finite value.`);
  return n;
}

function assertPositive(n: number, label: string): number {
  if (!(n > 0)) throw new Error(`${label} must be greater than zero.`);
  return n;
}

export function calculateDensity(args: {
  mass: number;
  massUnit: MassUnit;
  volume: number;
  volumeUnit: VolumeUnit;
  resultDensityUnit: DensityUnit;
}): DensityResult {
  const massIn = assertPositive(assertFinite(args.mass, 'Mass'), 'Mass');
  const volIn = assertPositive(assertFinite(args.volume, 'Volume'), 'Volume');
  const massKg = assertFinite(convertMassToBase(massIn, args.massUnit), 'Mass');
  const volumeM3 = assertFinite(
    convertVolumeToBase(volIn, args.volumeUnit),
    'Volume',
  );
  const densityKgPerM3 = assertFinite(massKg / volumeM3, 'Density');
  const displayValue = assertFinite(
    convertDensityFromBase(densityKgPerM3, args.resultDensityUnit),
    'Density',
  );
  const unit = DENSITY_UNIT_SHORT[args.resultDensityUnit];
  const breakdown = [
    'ρ = m / V',
    `Substitution: ρ = ${formatDensityValue(massIn)} ${MASS_UNIT_SHORT[args.massUnit]} / ${formatDensityValue(volIn)} ${VOLUME_UNIT_SHORT[args.volumeUnit]}`,
    `Normalized: m = ${formatDensityValue(massKg)} kg, V = ${formatDensityValue(volumeM3)} m³`,
    `ρ = ${formatDensityValue(massKg)} / ${formatDensityValue(volumeM3)} = ${formatDensityValue(densityKgPerM3)} kg/m³`,
    `Result: ${formatDensityValue(displayValue)} ${unit}`,
  ].join('\n');

  return {
    mode: 'density',
    massKg,
    volumeM3,
    densityKgPerM3,
    displayValue,
    displayUnit: unit,
    primaryLabel: 'Calculated Density',
    formulaUsed: MODE_FORMULA.density,
    breakdown,
    summaryText: `Density: ${formatDensityValue(displayValue)} ${unit}`,
    inputs: {
      mass: massIn,
      massUnit: args.massUnit,
      volume: volIn,
      volumeUnit: args.volumeUnit,
    },
  };
}

export function calculateVolume(args: {
  mass: number;
  massUnit: MassUnit;
  density: number;
  densityUnit: DensityUnit;
  resultVolumeUnit: VolumeUnit;
}): DensityResult {
  const massIn = assertPositive(assertFinite(args.mass, 'Mass'), 'Mass');
  const densIn = assertPositive(
    assertFinite(args.density, 'Density'),
    'Density',
  );
  const massKg = assertFinite(convertMassToBase(massIn, args.massUnit), 'Mass');
  const densityKgPerM3 = assertFinite(
    convertDensityToBase(densIn, args.densityUnit),
    'Density',
  );
  const volumeM3 = assertFinite(massKg / densityKgPerM3, 'Volume');
  const displayValue = assertFinite(
    convertVolumeFromBase(volumeM3, args.resultVolumeUnit),
    'Volume',
  );
  const unit = VOLUME_UNIT_SHORT[args.resultVolumeUnit];
  const breakdown = [
    'V = m / ρ',
    `Substitution: V = ${formatDensityValue(massIn)} ${MASS_UNIT_SHORT[args.massUnit]} / ${formatDensityValue(densIn)} ${DENSITY_UNIT_SHORT[args.densityUnit]}`,
    `Normalized: m = ${formatDensityValue(massKg)} kg, ρ = ${formatDensityValue(densityKgPerM3)} kg/m³`,
    `V = ${formatDensityValue(massKg)} / ${formatDensityValue(densityKgPerM3)} = ${formatDensityValue(volumeM3)} m³`,
    `Result: ${formatDensityValue(displayValue)} ${unit}`,
  ].join('\n');

  return {
    mode: 'volume',
    massKg,
    volumeM3,
    densityKgPerM3,
    displayValue,
    displayUnit: unit,
    primaryLabel: 'Calculated Volume',
    formulaUsed: MODE_FORMULA.volume,
    breakdown,
    summaryText: `Volume: ${formatDensityValue(displayValue)} ${unit}`,
    inputs: {
      mass: massIn,
      massUnit: args.massUnit,
      density: densIn,
      densityUnit: args.densityUnit,
    },
  };
}

export function calculateMass(args: {
  density: number;
  densityUnit: DensityUnit;
  volume: number;
  volumeUnit: VolumeUnit;
  resultMassUnit: MassUnit;
}): DensityResult {
  const densIn = assertPositive(
    assertFinite(args.density, 'Density'),
    'Density',
  );
  const volIn = assertPositive(assertFinite(args.volume, 'Volume'), 'Volume');
  const densityKgPerM3 = assertFinite(
    convertDensityToBase(densIn, args.densityUnit),
    'Density',
  );
  const volumeM3 = assertFinite(
    convertVolumeToBase(volIn, args.volumeUnit),
    'Volume',
  );
  const massKg = assertFinite(densityKgPerM3 * volumeM3, 'Mass');
  const displayValue = assertFinite(
    convertMassFromBase(massKg, args.resultMassUnit),
    'Mass',
  );
  const unit = MASS_UNIT_SHORT[args.resultMassUnit];
  const breakdown = [
    'm = ρ × V',
    `Substitution: m = ${formatDensityValue(densIn)} ${DENSITY_UNIT_SHORT[args.densityUnit]} × ${formatDensityValue(volIn)} ${VOLUME_UNIT_SHORT[args.volumeUnit]}`,
    `Normalized: ρ = ${formatDensityValue(densityKgPerM3)} kg/m³, V = ${formatDensityValue(volumeM3)} m³`,
    `m = ${formatDensityValue(densityKgPerM3)} × ${formatDensityValue(volumeM3)} = ${formatDensityValue(massKg)} kg`,
    `Result: ${formatDensityValue(displayValue)} ${unit}`,
  ].join('\n');

  return {
    mode: 'mass',
    massKg,
    volumeM3,
    densityKgPerM3,
    displayValue,
    displayUnit: unit,
    primaryLabel: 'Calculated Mass',
    formulaUsed: MODE_FORMULA.mass,
    breakdown,
    summaryText: `Mass: ${formatDensityValue(displayValue)} ${unit}`,
    inputs: {
      density: densIn,
      densityUnit: args.densityUnit,
      volume: volIn,
      volumeUnit: args.volumeUnit,
    },
  };
}

export function solveDensity(input: {
  mode: DensityMode;
  mass?: number;
  massUnit: MassUnit;
  volume?: number;
  volumeUnit: VolumeUnit;
  density?: number;
  densityUnit: DensityUnit;
  resultMassUnit: MassUnit;
  resultVolumeUnit: VolumeUnit;
  resultDensityUnit: DensityUnit;
}): DensityResult {
  switch (input.mode) {
    case 'density':
      return calculateDensity({
        mass: input.mass!,
        massUnit: input.massUnit,
        volume: input.volume!,
        volumeUnit: input.volumeUnit,
        resultDensityUnit: input.resultDensityUnit,
      });
    case 'volume':
      return calculateVolume({
        mass: input.mass!,
        massUnit: input.massUnit,
        density: input.density!,
        densityUnit: input.densityUnit,
        resultVolumeUnit: input.resultVolumeUnit,
      });
    case 'mass':
      return calculateMass({
        density: input.density!,
        densityUnit: input.densityUnit,
        volume: input.volume!,
        volumeUnit: input.volumeUnit,
        resultMassUnit: input.resultMassUnit,
      });
    default: {
      const _e: never = input.mode;
      throw new Error(`Unsupported mode: ${_e}`);
    }
  }
}

export function formatResultSummary(
  result: DensityResult,
  pageUrl: string,
): string {
  return [
    'Density Calculator',
    `Mode: ${result.primaryLabel}`,
    `Formula: ${result.formulaUsed}`,
    result.breakdown,
    pageUrl,
  ].join('\n');
}

export function rescaleMass(value: number, from: MassUnit, to: MassUnit): number {
  return convertMassFromBase(convertMassToBase(value, from), to);
}

export function rescaleVolume(
  value: number,
  from: VolumeUnit,
  to: VolumeUnit,
): number {
  return convertVolumeFromBase(convertVolumeToBase(value, from), to);
}

export function rescaleDensity(
  value: number,
  from: DensityUnit,
  to: DensityUnit,
): number {
  return convertDensityFromBase(convertDensityToBase(value, from), to);
}

export function inputHasAnyValue(input: DensityInput): boolean {
  if (input.mode === 'density') {
    return input.mass.trim() !== '' || input.volume.trim() !== '';
  }
  if (input.mode === 'volume') {
    return input.mass.trim() !== '' || input.density.trim() !== '';
  }
  return input.density.trim() !== '' || input.volume.trim() !== '';
}
