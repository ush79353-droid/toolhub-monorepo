/**
 * Port Length Calculator — bass-reflex / Helmholtz vent length.
 * Metric formula: L = (23562.5 × D² × N) / (V × Fb²) − (K × D)
 * with D in cm, V in liters, Fb in Hz, L in cm.
 */

export type DiameterUnit = 'mm' | 'cm' | 'in';
export type VolumeUnit = 'L' | 'cm3' | 'm3' | 'ft3';
export type LengthUnit = 'cm' | 'mm' | 'in' | 'ft';

/** Constant in the cm/liter DIY form of the circular-port length equation. */
export const PORT_LENGTH_CONSTANT = 23562.5;

/** Default end-correction coefficient for a typical flanged/unflanged mix. */
export const DEFAULT_END_CORRECTION = 0.732;

export const DIAMETER_UNITS: readonly {
  id: DiameterUnit;
  label: string;
  short: string;
}[] = [
  { id: 'cm', label: 'Centimeters (cm)', short: 'cm' },
  { id: 'mm', label: 'Millimeters (mm)', short: 'mm' },
  { id: 'in', label: 'Inches (in)', short: 'in' },
];

export const VOLUME_UNITS: readonly {
  id: VolumeUnit;
  label: string;
  short: string;
}[] = [
  { id: 'L', label: 'Liters (L)', short: 'L' },
  { id: 'cm3', label: 'Cubic centimeters (cm³)', short: 'cm³' },
  { id: 'm3', label: 'Cubic meters (m³)', short: 'm³' },
  { id: 'ft3', label: 'Cubic feet (ft³)', short: 'ft³' },
];

export const LENGTH_UNITS: readonly {
  id: LengthUnit;
  label: string;
  short: string;
}[] = [
  { id: 'cm', label: 'Centimeters (cm)', short: 'cm' },
  { id: 'mm', label: 'Millimeters (mm)', short: 'mm' },
  { id: 'in', label: 'Inches (in)', short: 'in' },
  { id: 'ft', label: 'Feet (ft)', short: 'ft' },
];

export const MODEL_NOTE =
  'L = (23562.5 × D² × N) / (V × Fb²) − (K × D) with D in cm, V in liters, Fb in Hz, L in cm. K accounts for acoustic end correction (Leff = L + K·D).';

export const DISCLAIMER =
  'Educational bass-reflex design aid. Use net internal enclosure volume. Real cabinets, flares, bends, and temperature shift tuning; verify with measurement.';

export const GUIDANCE_NOTE =
  'Enter ports, vent diameter, internal box volume, tuning frequency, and end-correction K. Port length updates live in your chosen length unit.';

export interface PortLengthInput {
  portCount: string;
  diameter: string;
  diameterUnit: DiameterUnit;
  volume: string;
  volumeUnit: VolumeUnit;
  tuningHz: string;
  endCorrection: string;
  lengthUnit: LengthUnit;
}

export interface PortLengthResult {
  portCount: number;
  diameterCm: number;
  diameterLabel: string;
  volumeL: number;
  volumeLabel: string;
  tuningHz: number;
  endCorrection: number;
  lengthCm: number;
  lengthEffectiveCm: number;
  lengthDisplay: number;
  lengthLabel: string;
  lengthUnit: LengthUnit;
  totalAreaCm2: number;
  interpretation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PortLengthFieldErrors = {
  portCount?: string;
  diameter?: string;
  volume?: string;
  tuningHz?: string;
  endCorrection?: string;
  form?: string;
};

export function createEmptyInput(): PortLengthInput {
  return {
    portCount: '',
    diameter: '',
    diameterUnit: 'cm',
    volume: '',
    volumeUnit: 'L',
    tuningHz: '',
    endCorrection: String(DEFAULT_END_CORRECTION),
    lengthUnit: 'cm',
  };
}

/** Worked-example defaults used by Reload. */
export function createDefaultInput(): PortLengthInput {
  return {
    portCount: '1',
    diameter: '10',
    diameterUnit: 'cm',
    volume: '50',
    volumeUnit: 'L',
    tuningHz: '35',
    endCorrection: String(DEFAULT_END_CORRECTION),
    lengthUnit: 'cm',
  };
}

export function createBlankInput(): PortLengthInput {
  return createEmptyInput();
}
