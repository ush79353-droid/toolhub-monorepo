/**
 * Pure helium-balloons buoyancy engine — SI units internally.
 */

import {
  MODEL_NOTE,
  SAFETY_NOTE,
  type HeliumBalloonsResult,
  type LengthUnit,
  type LiftingGas,
  type MassUnit,
  type VolumeUnit,
} from './types';

export const G = 9.80665;

/** Reference densities ~15 °C, 101.325 kPa (kg/m³). */
export const AIR_DENSITY_REF = 1.225;
export const HELIUM_DENSITY_REF = 0.169;
export const HYDROGEN_DENSITY_REF = 0.085;
export const NITROGEN_DENSITY_REF = 1.17;

export const LITERS_PER_CUBIC_METER = 1000;
export const CM3_PER_CUBIC_METER = 1_000_000;
export const CUBIC_FEET_PER_CUBIC_METER = 35.31466672148859;
export const US_GALLONS_PER_CUBIC_METER = 264.1720523581484;

export const M_PER_MM = 0.001;
export const M_PER_CM = 0.01;
export const M_PER_IN = 0.0254;
export const M_PER_FT = 0.3048;

export const KG_PER_MG = 1e-6;
export const KG_PER_G = 0.001;
export const KG_PER_OZ = 0.028349523125;
export const KG_PER_LB = 0.45359237;

/** Ideal-gas scale from reference (15 °C, 101.325 kPa). Educational only. */
export const REF_TEMP_K = 15 + 273.15;
export const REF_PRESSURE_KPA = 101.325;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function toMeters(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'mm':
      return value * M_PER_MM;
    case 'cm':
      return value * M_PER_CM;
    case 'm':
      return value;
    case 'in':
      return value * M_PER_IN;
    case 'ft':
      return value * M_PER_FT;
    default:
      return NaN;
  }
}

export function toKg(value: number, unit: MassUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'mg':
      return value * KG_PER_MG;
    case 'g':
      return value * KG_PER_G;
    case 'kg':
      return value;
    case 'oz':
      return value * KG_PER_OZ;
    case 'lb':
      return value * KG_PER_LB;
    default:
      return NaN;
  }
}

export function fromKg(kg: number, unit: MassUnit): number {
  if (!Number.isFinite(kg)) return NaN;
  switch (unit) {
    case 'mg':
      return kg / KG_PER_MG;
    case 'g':
      return kg / KG_PER_G;
    case 'kg':
      return kg;
    case 'oz':
      return kg / KG_PER_OZ;
    case 'lb':
      return kg / KG_PER_LB;
    default:
      return NaN;
  }
}

export function toM3(value: number, unit: VolumeUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'L':
      return value / LITERS_PER_CUBIC_METER;
    case 'cm3':
      return value / CM3_PER_CUBIC_METER;
    case 'm3':
      return value;
    case 'ft3':
      return value / CUBIC_FEET_PER_CUBIC_METER;
    case 'gal':
      return value / US_GALLONS_PER_CUBIC_METER;
    default:
      return NaN;
  }
}

export function fromM3(m3: number, unit: VolumeUnit): number {
  if (!Number.isFinite(m3)) return NaN;
  switch (unit) {
    case 'L':
      return m3 * LITERS_PER_CUBIC_METER;
    case 'cm3':
      return m3 * CM3_PER_CUBIC_METER;
    case 'm3':
      return m3;
    case 'ft3':
      return m3 * CUBIC_FEET_PER_CUBIC_METER;
    case 'gal':
      return m3 * US_GALLONS_PER_CUBIC_METER;
    default:
      return NaN;
  }
}

export function sphereVolumeM3(diameterM: number): number {
  if (!(diameterM > 0) || !Number.isFinite(diameterM)) return NaN;
  return (Math.PI * diameterM ** 3) / 6;
}

export function ellipsoidVolumeM3(aM: number, bM: number, cM: number): number {
  if (!(aM > 0 && bM > 0 && cM > 0)) return NaN;
  if (![aM, bM, cM].every(Number.isFinite)) return NaN;
  return (4 / 3) * Math.PI * aM * bM * cM;
}

export function gasDensityRef(gas: LiftingGas, customKgM3: number): number {
  switch (gas) {
    case 'helium':
      return HELIUM_DENSITY_REF;
    case 'hydrogen':
      return HYDROGEN_DENSITY_REF;
    case 'nitrogen':
      return NITROGEN_DENSITY_REF;
    case 'custom':
      return customKgM3;
    default:
      return NaN;
  }
}

/**
 * Scale a reference density with ideal-gas T/P.
 * ρ = ρ_ref × (P/P_ref) × (T_ref/T). Educational approximation only.
 */
export function scaleDensityIdealGas(
  densityRef: number,
  tempC: number,
  pressureKPa: number
): number {
  if (!(densityRef > 0) || !Number.isFinite(densityRef)) return NaN;
  if (!Number.isFinite(tempC) || !Number.isFinite(pressureKPa)) return NaN;
  const tK = tempC + 273.15;
  if (!(tK > 0) || !(pressureKPa > 0)) return NaN;
  return densityRef * (pressureKPa / REF_PRESSURE_KPA) * (REF_TEMP_K / tK);
}

export interface HeliumBalloonCalcArgs {
  payloadMassKg: number;
  balloonVolumeM3: number;
  balloonEnvelopeMassKg: number;
  attachmentMassKg: number;
  airDensityKgM3: number;
  gasDensityKgM3: number;
  liftMarginFraction: number;
}

export function calculateHeliumBalloon(
  args: HeliumBalloonCalcArgs
): HeliumBalloonsResult {
  const {
    payloadMassKg,
    balloonVolumeM3,
    balloonEnvelopeMassKg,
    attachmentMassKg,
    airDensityKgM3,
    gasDensityKgM3,
    liftMarginFraction,
  } = args;

  const warnings: string[] = [];
  const assumptions = [
    'Archimedes buoyancy with constant densities for the chosen conditions.',
    'Net lift mass = (ρ_air − ρ_gas)·V − m_envelope − m_attachments.',
    'Balloon count uses ceil(payload / effective_lift) when effective lift > 0.',
  ];

  const displacedAirMassKg = airDensityKgM3 * balloonVolumeM3;
  const gasMassKg = gasDensityKgM3 * balloonVolumeM3;
  const buoyantForceN = displacedAirMassKg * G;
  const grossLiftKg = (airDensityKgM3 - gasDensityKgM3) * balloonVolumeM3;
  const envelopePlusAttachmentKg =
    balloonEnvelopeMassKg + attachmentMassKg;
  const netLiftPerBalloonKg = grossLiftKg - envelopePlusAttachmentKg;
  const margin = Math.max(0, liftMarginFraction);
  const effectiveLiftPerBalloonKg =
    netLiftPerBalloonKg > 0
      ? netLiftPerBalloonKg / (1 + margin)
      : netLiftPerBalloonKg;

  if (gasDensityKgM3 >= airDensityKgM3) {
    warnings.push(
      'Gas density is not lower than air density — no positive buoyancy from the gas alone.'
    );
  }
  if (netLiftPerBalloonKg <= 0) {
    warnings.push(
      'This balloon configuration does not provide positive net lifting capacity.'
    );
  }
  if (margin > 0 && netLiftPerBalloonKg > 0) {
    assumptions.push(
      `Lift margin ${(margin * 100).toFixed(1)}% reduces usable lift per balloon for ascent/safety buffer.`
    );
  }

  let requiredBalloonCount: number | null = null;
  let totalGasVolumeM3: number | null = null;
  let totalNetLiftKg: number | null = null;
  let excessLiftKg: number | null = null;
  let canLiftPayload = false;
  let impossibleReason: string | null = null;

  if (!(balloonVolumeM3 > 0)) {
    impossibleReason = 'Balloon volume must be positive.';
  } else if (!(effectiveLiftPerBalloonKg > 0)) {
    impossibleReason =
      'This balloon configuration does not provide positive net lifting capacity.';
  } else if (payloadMassKg < 0) {
    impossibleReason = 'Payload mass cannot be negative.';
  } else if (payloadMassKg === 0) {
    requiredBalloonCount = 0;
    totalGasVolumeM3 = 0;
    totalNetLiftKg = 0;
    excessLiftKg = 0;
    canLiftPayload = true;
  } else {
    const n = Math.ceil(payloadMassKg / effectiveLiftPerBalloonKg);
    if (!Number.isFinite(n) || n > 1_000_000_000) {
      impossibleReason =
        'Required balloon count is unrealistically large for this configuration.';
    } else {
      requiredBalloonCount = n;
      totalGasVolumeM3 = n * balloonVolumeM3;
      totalNetLiftKg = n * netLiftPerBalloonKg;
      excessLiftKg = totalNetLiftKg - payloadMassKg;
      canLiftPayload = excessLiftKg >= 0;
    }
  }

  const altitudeNote =
    'Maximum altitude depends on expanding gas, cooling, envelope stretch/burst limits, and changing air density. This calculator does not invent a flight ceiling from sea-level densities alone. Use meteorological balloon tools with burst diameter and atmospheric profiles for altitude estimates.';

  return {
    balloonVolumeM3: roundN(balloonVolumeM3, 10),
    buoyantForceN: roundN(buoyantForceN, 6),
    gasMassKg: roundN(gasMassKg, 10),
    displacedAirMassKg: roundN(displacedAirMassKg, 10),
    grossLiftKg: roundN(grossLiftKg, 10),
    envelopePlusAttachmentKg: roundN(envelopePlusAttachmentKg, 10),
    netLiftPerBalloonKg: roundN(netLiftPerBalloonKg, 10),
    effectiveLiftPerBalloonKg: roundN(effectiveLiftPerBalloonKg, 10),
    requiredBalloonCount,
    totalGasVolumeM3:
      totalGasVolumeM3 == null ? null : roundN(totalGasVolumeM3, 10),
    totalNetLiftKg: totalNetLiftKg == null ? null : roundN(totalNetLiftKg, 10),
    excessLiftKg: excessLiftKg == null ? null : roundN(excessLiftKg, 10),
    canLiftPayload,
    airDensityKgM3: roundN(airDensityKgM3, 8),
    gasDensityKgM3: roundN(gasDensityKgM3, 8),
    payloadKg: roundN(payloadMassKg, 10),
    liftMarginFraction: margin,
    impossibleReason,
    modelNote: MODEL_NOTE,
    safetyNote: SAFETY_NOTE,
    warnings,
    assumptions,
    altitudeNote,
  };
}

export function formatMass(kg: number, unit: MassUnit, digits = 4): string {
  const v = fromKg(kg, unit);
  if (!Number.isFinite(v)) return '—';
  return `${roundN(v, digits)} ${unit}`;
}

export function formatVolume(
  m3: number,
  unit: VolumeUnit,
  digits = 4
): string {
  const v = fromM3(m3, unit);
  if (!Number.isFinite(v)) return '—';
  const label =
    unit === 'cm3'
      ? 'cm³'
      : unit === 'm3'
        ? 'm³'
        : unit === 'ft3'
          ? 'ft³'
          : unit === 'gal'
            ? 'US gal'
            : 'L';
  return `${roundN(v, digits)} ${label}`;
}

export function formatResultSummary(
  result: HeliumBalloonsResult,
  massUnit: MassUnit,
  volumeUnit: VolumeUnit,
  gasLabel: string,
  shapeLabel: string,
  pageUrl: string
): string {
  const lines = [
    'Helium Balloons Calculator',
    'Omega Calculators',
    '',
    `Payload: ${formatMass(result.payloadKg, massUnit)}`,
    `Balloon shape: ${shapeLabel}`,
    `Gas: ${gasLabel}`,
    `Volume per balloon: ${formatVolume(result.balloonVolumeM3, volumeUnit)}`,
    `Gross lift per balloon: ${formatMass(result.grossLiftKg, massUnit)}`,
    `Net lift per balloon: ${formatMass(result.netLiftPerBalloonKg, massUnit)}`,
  ];
  if (result.requiredBalloonCount != null) {
    lines.push(`Required balloons: ${result.requiredBalloonCount}`);
    if (result.totalGasVolumeM3 != null) {
      lines.push(
        `Total gas volume: ${formatVolume(result.totalGasVolumeM3, volumeUnit)}`
      );
    }
    if (result.excessLiftKg != null) {
      lines.push(`Excess lift: ${formatMass(result.excessLiftKg, massUnit)}`);
    }
  } else if (result.impossibleReason) {
    lines.push(result.impossibleReason);
  }
  lines.push('', result.modelNote, result.safetyNote, '', pageUrl);
  return lines.join('\n');
}
