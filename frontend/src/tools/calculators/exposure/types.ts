/**
 * Exposure Calculator — EV100, ISO-adjusted EV, stop contributions.
 */

export const APERTURE_PRESETS = [
  1, 1.2, 1.4, 1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22, 32,
] as const;

/** Common shutter speeds as seconds. */
export const SHUTTER_PRESETS_S = [
  1 / 8000,
  1 / 4000,
  1 / 2000,
  1 / 1000,
  1 / 500,
  1 / 250,
  1 / 125,
  1 / 60,
  1 / 30,
  1 / 15,
  1 / 8,
  1 / 4,
  1 / 2,
  1,
  2,
  5,
  10,
  30,
] as const;

export const ISO_PRESETS = [
  50, 100, 200, 400, 800, 1600, 3200, 6400, 12800, 25600, 51200,
] as const;

export const COMPENSATION_PRESETS = [
  -3, -2, -1, -0.5, 0, 0.5, 1, 2, 3,
] as const;

/** Reference for stop-difference displays (full-stop mid aperture). */
export const REF_APERTURE = 5.6;
export const REF_SHUTTER_S = 1 / 125;
export const REF_ISO = 100;

export const MODEL_NOTE =
  'EV₁₀₀ = log₂(N²/t); EV = EV₁₀₀ − log₂(ISO/100). Stop deltas vs f/5.6, 1/125 s, ISO 100: S_N = 2·log₂(N/N_ref), S_t = log₂(t/t_ref), S_ISO = log₂(ISO/ISO_ref). ΔEV = S_t − S_N + S_ISO + compensation + S_ND.';

export const DISCLAIMER =
  'EV describes the aperture–shutter combination (and ISO-adjusted brightness). “Correct” exposure depends on scene luminance and metering intent — these numbers are relative to your chosen settings and reference, not an absolute light meter reading.';

export const GUIDANCE_NOTE =
  'Set aperture, shutter, and ISO. Optional ND optical density and exposure compensation adjust the total stop change vs the f/5.6 · 1/125 · ISO 100 reference.';

export interface ExposureInput {
  apertureOpen: boolean;
  shutterOpen: boolean;
  isoOpen: boolean;
  aperture: string;
  focalLength: string;
  shutterSeconds: string;
  iso: string;
  ndOpticalDensity: string;
  compensationEv: string;
}

export interface ExposureResult {
  aperture: number;
  focalLengthMm: number | null;
  shutterSeconds: number;
  iso: number;
  ndOpticalDensity: number;
  compensationEv: number;
  ev100: number;
  evIso: number;
  apertureStops: number;
  shutterStops: number;
  isoStops: number;
  ndStops: number;
  deltaEv: number;
  finalAdjustmentEv: number;
  exposureBias: 'underexposed' | 'balanced' | 'overexposed';
  equivalentHint: string;
  summaryText: string;
  explanation: string;
}

export interface ExposureFieldErrors {
  form?: string;
  aperture?: string;
  focalLength?: string;
  shutterSeconds?: string;
  iso?: string;
  ndOpticalDensity?: string;
  compensationEv?: string;
}

export function createDefaultInput(): ExposureInput {
  return {
    apertureOpen: true,
    shutterOpen: true,
    isoOpen: true,
    aperture: '4',
    focalLength: '50',
    shutterSeconds: String(1 / 125),
    iso: '100',
    ndOpticalDensity: '0',
    compensationEv: '0',
  };
}

export function createEmptyInput(): ExposureInput {
  return createDefaultInput();
}

export function createBlankInput(): ExposureInput {
  return {
    apertureOpen: true,
    shutterOpen: true,
    isoOpen: true,
    aperture: '',
    focalLength: '',
    shutterSeconds: '',
    iso: '',
    ndOpticalDensity: '',
    compensationEv: '0',
  };
}
