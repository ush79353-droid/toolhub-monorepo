import {
  AREA_UNITS,
  DISCLAIMER,
  ENERGY_UNITS,
  MODEL_NOTE,
  SHEAR_MODULUS_UNITS,
  SLIP_UNITS,
  type AreaUnit,
  type CompareResult,
  type EnergyResult,
  type EnergyUnit,
  type EarthquakeResult,
  type MomentResult,
  type ShearModulusUnit,
  type SlipUnit,
} from './types';

/** Empirical radiated seismic energy (joules): log₁₀(E) = 1.5M + 4.8 */
export function calculateSeismicEnergyJoules(magnitude: number): number {
  if (!Number.isFinite(magnitude)) throw new Error('Invalid magnitude.');
  return 10 ** (1.5 * magnitude + 4.8);
}

export function calculateEnergyRatio(m1: number, m2: number): number {
  if (!Number.isFinite(m1) || !Number.isFinite(m2)) {
    throw new Error('Invalid magnitudes for energy ratio.');
  }
  return 10 ** (1.5 * (m2 - m1));
}

export function calculateMagnitudeDifference(m1: number, m2: number): number {
  return m2 - m1;
}

/** Approximate amplitude ratio for ΔM (local/wave amplitude ~ 10^ΔM). */
export function approximateAmplitudeRatio(deltaM: number): number {
  return 10 ** deltaM;
}

/** Seismic moment M₀ = μ A D (N·m when SI). */
export function calculateSeismicMoment(
  shearModulusPa: number,
  ruptureAreaM2: number,
  averageSlipM: number
): number {
  if (
    !(shearModulusPa > 0) ||
    !(ruptureAreaM2 > 0) ||
    !(averageSlipM > 0) ||
    !Number.isFinite(shearModulusPa + ruptureAreaM2 + averageSlipM)
  ) {
    throw new Error('Invalid μ, A, or D for seismic moment.');
  }
  return shearModulusPa * ruptureAreaM2 * averageSlipM;
}

/** Mw = (2/3)(log₁₀(M₀) − 9.1), M₀ in N·m. */
export function calculateMomentMagnitude(seismicMomentNm: number): number {
  if (!(seismicMomentNm > 0) || !Number.isFinite(seismicMomentNm)) {
    throw new Error('Seismic moment must be positive.');
  }
  return (2 / 3) * (Math.log10(seismicMomentNm) - 9.1);
}

export function energyUnitFactor(unit: EnergyUnit): number {
  const row = ENERGY_UNITS.find((u) => u.value === unit);
  return row?.factor ?? 1;
}

export function convertEnergyFromJoules(
  joules: number,
  unit: EnergyUnit
): number {
  return joules / energyUnitFactor(unit);
}

export function shearModulusToPa(
  value: number,
  unit: ShearModulusUnit
): number {
  const row = SHEAR_MODULUS_UNITS.find((u) => u.value === unit);
  return value * (row?.toPa ?? 1);
}

export function areaToM2(value: number, unit: AreaUnit): number {
  const row = AREA_UNITS.find((u) => u.value === unit);
  return value * (row?.toM2 ?? 1);
}

export function slipToM(value: number, unit: SlipUnit): number {
  const row = SLIP_UNITS.find((u) => u.value === unit);
  return value * (row?.toM ?? 1);
}

export function formatScientific(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return '';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e6 || abs < 1e-3) {
    return n.toExponential(digits);
  }
  const rounded = Number(n.toPrecision(digits + 1));
  return String(rounded);
}

export function formatEnergy(
  joules: number,
  unit: EnergyUnit
): string {
  const v = convertEnergyFromJoules(joules, unit);
  return `${formatScientific(v)} ${unit}`;
}

export function buildEnergyResult(
  magnitude: number,
  energyUnit: EnergyUnit
): EnergyResult {
  const energyJoules = calculateSeismicEnergyJoules(magnitude);
  return {
    magnitude,
    energyJoules,
    energyInSelectedUnit: convertEnergyFromJoules(energyJoules, energyUnit),
    energyUnit,
    energyFormatted: formatEnergy(energyJoules, energyUnit),
  };
}

export function buildCompareResult(m1: number, m2: number): CompareResult {
  const deltaM = calculateMagnitudeDifference(m1, m2);
  const energyRatio = calculateEnergyRatio(m1, m2);
  return {
    magnitude1: m1,
    magnitude2: m2,
    deltaM,
    energyRatio,
    amplitudeRatioApprox: approximateAmplitudeRatio(deltaM),
    energyRatioFormatted: formatScientific(energyRatio, 4),
  };
}

export function buildMomentResultFromMoment(
  seismicMomentNm: number
): MomentResult {
  const mw = calculateMomentMagnitude(seismicMomentNm);
  return {
    seismicMomentNm,
    momentMagnitude: mw,
    momentFormatted: `${formatScientific(seismicMomentNm)} N·m`,
    mwFormatted: `Mw ${Number(mw.toFixed(3))}`,
    fromComponents: false,
  };
}

export function buildMomentResultFromComponents(
  shearModulusPa: number,
  ruptureAreaM2: number,
  averageSlipM: number
): MomentResult {
  const m0 = calculateSeismicMoment(
    shearModulusPa,
    ruptureAreaM2,
    averageSlipM
  );
  const base = buildMomentResultFromMoment(m0);
  return { ...base, fromComponents: true };
}

export function generateEarthquakeResult(parts: {
  energy: EnergyResult | null;
  compare: CompareResult | null;
  moment: MomentResult | null;
}): EarthquakeResult {
  return {
    energy: parts.energy,
    compare: parts.compare,
    moment: parts.moment,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: EarthquakeResult,
  pageUrl: string
): string {
  const lines = ['Earthquake Calculator'];
  if (result.energy) {
    lines.push(
      `Magnitude ${result.energy.magnitude} → energy ≈ ${result.energy.energyFormatted} (empirical radiated)`
    );
  }
  if (result.compare) {
    lines.push(
      `Compare M ${result.compare.magnitude1} vs ${result.compare.magnitude2}: energy ratio ≈ ${result.compare.energyRatioFormatted}×`
    );
  }
  if (result.moment) {
    lines.push(
      `M₀ ≈ ${result.moment.momentFormatted} → ${result.moment.mwFormatted}`
    );
  }
  lines.push(MODEL_NOTE, DISCLAIMER, pageUrl);
  return lines.join('\n');
}
