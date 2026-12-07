/**
 * Pure port-length engine (no React / HTTP / Mongo).
 * L_cm = (23562.5 × D_cm² × N) / (V_L × Fb²) − (K × D_cm)
 */

import {
  DEFAULT_END_CORRECTION,
  DIAMETER_UNITS,
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  PORT_LENGTH_CONSTANT,
  VOLUME_UNITS,
  type DiameterUnit,
  type LengthUnit,
  type PortLengthInput,
  type PortLengthResult,
  type VolumeUnit,
} from './types';

const CM_PER_IN = 2.54;
const L_PER_FT3 = 28.316846592;

export function diameterToCm(value: number, unit: DiameterUnit): number {
  if (unit === 'mm') return value / 10;
  if (unit === 'in') return value * CM_PER_IN;
  return value;
}

export function cmToDiameter(cm: number, unit: DiameterUnit): number {
  if (unit === 'mm') return cm * 10;
  if (unit === 'in') return cm / CM_PER_IN;
  return cm;
}

export function volumeToLiters(value: number, unit: VolumeUnit): number {
  switch (unit) {
    case 'L':
      return value;
    case 'cm3':
      return value / 1000;
    case 'm3':
      return value * 1000;
    case 'ft3':
      return value * L_PER_FT3;
  }
}

export function litersToVolume(liters: number, unit: VolumeUnit): number {
  switch (unit) {
    case 'L':
      return liters;
    case 'cm3':
      return liters * 1000;
    case 'm3':
      return liters / 1000;
    case 'ft3':
      return liters / L_PER_FT3;
  }
}

export function cmToLength(cm: number, unit: LengthUnit): number {
  switch (unit) {
    case 'cm':
      return cm;
    case 'mm':
      return cm * 10;
    case 'in':
      return cm / CM_PER_IN;
    case 'ft':
      return cm / (CM_PER_IN * 12);
  }
}

export function roundDisplay(value: number, precision: number): number {
  const f = 10 ** precision;
  return Math.round(value * f) / f;
}

export function formatFixed(value: number, precision: number): string {
  if (!Number.isFinite(value)) return '—';
  return roundDisplay(value, precision).toFixed(precision);
}

/** Total circular port area in cm². */
export function totalPortAreaCm2(diameterCm: number, portCount: number): number {
  return portCount * Math.PI * (diameterCm / 2) ** 2;
}

/**
 * Physical port length in cm (metric DIY form).
 * Effective length Leff = L + K·D.
 */
export function portLengthCm(args: {
  portCount: number;
  diameterCm: number;
  volumeL: number;
  tuningHz: number;
  endCorrection: number;
}): number {
  const { portCount, diameterCm, volumeL, tuningHz, endCorrection } = args;
  if (!(portCount > 0 && Number.isInteger(portCount))) {
    throw new Error('Port count must be a positive integer.');
  }
  if (!(diameterCm > 0 && volumeL > 0 && tuningHz > 0 && endCorrection > 0)) {
    throw new Error('Diameter, volume, frequency, and K must be positive.');
  }
  const numerator = PORT_LENGTH_CONSTANT * diameterCm * diameterCm * portCount;
  const denominator = volumeL * tuningHz * tuningHz;
  return numerator / denominator - endCorrection * diameterCm;
}

/**
 * Reconstruct Fb from Helmholtz form consistent with this constant:
 * Fb = sqrt( (23562.5 × D² × N) / (V × Leff) ) with Leff = L + K·D.
 */
export function tuningFromLengthCm(args: {
  portCount: number;
  diameterCm: number;
  volumeL: number;
  lengthCm: number;
  endCorrection: number;
}): number {
  const leff = args.lengthCm + args.endCorrection * args.diameterCm;
  if (!(leff > 0)) throw new Error('Effective length must be positive.');
  const num =
    PORT_LENGTH_CONSTANT *
    args.diameterCm *
    args.diameterCm *
    args.portCount;
  return Math.sqrt(num / (args.volumeL * leff));
}

export function calculatePortLength(
  input: PortLengthInput,
): PortLengthResult {
  const portCount = Number.parseInt(input.portCount.trim(), 10);
  const diameterRaw = Number(input.diameter.trim());
  const volumeRaw = Number(input.volume.trim());
  const tuningHz = Number(input.tuningHz.trim());
  const endCorrection = Number(input.endCorrection.trim());

  const diameterCm = diameterToCm(diameterRaw, input.diameterUnit);
  const volumeL = volumeToLiters(volumeRaw, input.volumeUnit);
  const lengthCm = portLengthCm({
    portCount,
    diameterCm,
    volumeL,
    tuningHz,
    endCorrection,
  });

  if (!Number.isFinite(lengthCm)) {
    throw new Error('Port length calculation produced a non-finite result.');
  }
  if (lengthCm <= 0) {
    throw new Error(
      'Calculated port length is zero or negative — adjust diameter, volume, tuning, or K for a practical vent.',
    );
  }

  const lengthDisplay = cmToLength(lengthCm, input.lengthUnit);
  const lengthShort =
    LENGTH_UNITS.find((u) => u.id === input.lengthUnit)?.short ??
    input.lengthUnit;
  const diaShort =
    DIAMETER_UNITS.find((u) => u.id === input.diameterUnit)?.short ??
    input.diameterUnit;
  const volShort =
    VOLUME_UNITS.find((u) => u.id === input.volumeUnit)?.short ??
    input.volumeUnit;

  const lengthLabel = `${formatFixed(lengthDisplay, 2)} ${lengthShort}`;
  const diameterLabel = `${formatFixed(diameterRaw, 2)} ${diaShort}`;
  const volumeLabel = `${formatFixed(volumeRaw, 2)} ${volShort}`;
  const area = totalPortAreaCm2(diameterCm, portCount);

  return {
    portCount,
    diameterCm,
    diameterLabel,
    volumeL,
    volumeLabel,
    tuningHz,
    endCorrection,
    lengthCm,
    lengthEffectiveCm: lengthCm + endCorrection * diameterCm,
    lengthDisplay,
    lengthLabel,
    lengthUnit: input.lengthUnit,
    totalAreaCm2: area,
    interpretation: `${portCount}× ${diameterLabel} vent in a ${volumeLabel} net box tuned to ${formatFixed(tuningHz, 2)} Hz (K = ${formatFixed(endCorrection, 3)}) needs about ${lengthLabel} of port length.`,
    summaryText: `Port length: ${lengthLabel} (N=${portCount}, D=${diameterLabel}, V=${volumeLabel}, Fb=${formatFixed(tuningHz, 2)} Hz, K=${formatFixed(endCorrection, 3)})`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PortLengthResult,
  pageUrl: string,
): string {
  return [
    'Port Length Calculator',
    result.summaryText,
    `Effective length Leff ≈ ${formatFixed(result.lengthEffectiveCm, 2)} cm`,
    `Total port area ≈ ${formatFixed(result.totalAreaCm2, 2)} cm²`,
    pageUrl,
  ].join('\n');
}

export { DEFAULT_END_CORRECTION, PORT_LENGTH_CONSTANT };
