/**
 * Shutter Speed Calculator — scene EV₁₀₀ → t / N / ISO (exposure triangle).
 */

export type CalcMode = 'shutter' | 'aperture' | 'iso';

export type LightingId =
  | 'bright-sun'
  | 'direct-sun'
  | 'hazy-sun'
  | 'cloudy-bright'
  | 'overcast'
  | 'heavy-overcast'
  | 'open-shade'
  | 'indoor-bright'
  | 'indoor-normal'
  | 'indoor-dim'
  | 'night'
  | 'custom';

export type AperturePresetId =
  | '1.0'
  | '1.2'
  | '1.4'
  | '1.8'
  | '2.0'
  | '2.8'
  | '3.5'
  | '4'
  | '5.6'
  | '8'
  | '11'
  | '16'
  | '22'
  | 'custom';

export type IsoPresetId =
  | '50'
  | '100'
  | '200'
  | '400'
  | '800'
  | '1600'
  | '3200'
  | '6400'
  | '12800'
  | '25600'
  | 'custom';

/** Scene luminance estimates as EV at ISO 100 (not measured meter readings). */
export const LIGHTING_PRESETS: readonly {
  id: LightingId;
  label: string;
  ev100: number | null;
  note: string;
}[] = [
  {
    id: 'bright-sun',
    label: 'Bright sunlight',
    ev100: 15,
    note: 'Sunny 16 reference',
  },
  {
    id: 'direct-sun',
    label: 'Direct sunlight',
    ev100: 15,
    note: 'Sunny 16 reference',
  },
  {
    id: 'hazy-sun',
    label: 'Hazy sun / clear sky',
    ev100: 14,
    note: 'Adjusted sunny reference',
  },
  {
    id: 'cloudy-bright',
    label: 'Cloudy bright',
    ev100: 13,
    note: 'Cloudy reference',
  },
  {
    id: 'overcast',
    label: 'Overcast',
    ev100: 12,
    note: 'Overcast reference',
  },
  {
    id: 'heavy-overcast',
    label: 'Heavy overcast',
    ev100: 11,
    note: 'Low-light daylight reference',
  },
  {
    id: 'open-shade',
    label: 'Open shade',
    ev100: 12,
    note: 'Shade reference',
  },
  {
    id: 'indoor-bright',
    label: 'Indoor bright lighting',
    ev100: 9,
    note: 'Indoor lighting estimate',
  },
  {
    id: 'indoor-normal',
    label: 'Indoor normal lighting',
    ev100: 7,
    note: 'Indoor lighting estimate',
  },
  {
    id: 'indoor-dim',
    label: 'Indoor dim lighting',
    ev100: 5,
    note: 'Low-light estimate',
  },
  {
    id: 'night',
    label: 'Night photography',
    ev100: 3,
    note: 'User-adjustable EV recommended',
  },
  {
    id: 'custom',
    label: 'Custom exposure value (EV)',
    ev100: null,
    note: 'Enter measured or estimated EV₁₀₀',
  },
];

export const APERTURE_PRESETS: readonly {
  id: AperturePresetId;
  label: string;
  value: number | null;
}[] = [
  { id: '1.0', label: 'f/1.0', value: 1 },
  { id: '1.2', label: 'f/1.2', value: 1.2 },
  { id: '1.4', label: 'f/1.4', value: 1.4 },
  { id: '1.8', label: 'f/1.8', value: 1.8 },
  { id: '2.0', label: 'f/2.0', value: 2 },
  { id: '2.8', label: 'f/2.8', value: 2.8 },
  { id: '3.5', label: 'f/3.5', value: 3.5 },
  { id: '4', label: 'f/4', value: 4 },
  { id: '5.6', label: 'f/5.6', value: 5.6 },
  { id: '8', label: 'f/8', value: 8 },
  { id: '11', label: 'f/11', value: 11 },
  { id: '16', label: 'f/16', value: 16 },
  { id: '22', label: 'f/22', value: 22 },
  { id: 'custom', label: 'Custom aperture', value: null },
];

export const ISO_PRESETS: readonly {
  id: IsoPresetId;
  label: string;
  value: number | null;
}[] = [
  { id: '50', label: 'ISO 50', value: 50 },
  { id: '100', label: 'ISO 100', value: 100 },
  { id: '200', label: 'ISO 200', value: 200 },
  { id: '400', label: 'ISO 400', value: 400 },
  { id: '800', label: 'ISO 800', value: 800 },
  { id: '1600', label: 'ISO 1600', value: 1600 },
  { id: '3200', label: 'ISO 3200', value: 3200 },
  { id: '6400', label: 'ISO 6400', value: 6400 },
  { id: '12800', label: 'ISO 12800', value: 12800 },
  { id: '25600', label: 'ISO 25600', value: 25600 },
  { id: 'custom', label: 'Custom ISO', value: null },
];

/** Standard shutter speeds (seconds) for nearest-display matching. */
export const STANDARD_SHUTTERS_S: readonly number[] = [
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
  4,
  8,
  15,
  30,
];

export const MODEL_NOTE =
  'Scene EV is ISO 100 luminance. t = N²·100 / (ISO·2^(EV−comp)); positive exposure compensation brightens (lengthens t). Exact duration is kept; nearest standard shutter is display-only.';

export const DISCLAIMER =
  'Lighting presets are approximate EV₁₀₀ estimates (e.g. Sunny 16 ≈ EV 15), not meter readings. Real scenes vary with reflectance, weather, and metering intent.';

export const GUIDANCE_NOTE =
  'Pick a lighting estimate (or custom EV₁₀₀), set aperture and ISO, then solve for shutter — or switch mode to solve aperture or ISO.';

export interface ShutterSpeedInput {
  mode: CalcMode;
  lighting: LightingId;
  customEv: string;
  compensationEv: string;
  aperturePreset: AperturePresetId;
  customAperture: string;
  isoPreset: IsoPresetId;
  customIso: string;
  /** Used in aperture/iso modes; also synced after shutter solve. */
  shutterSeconds: string;
}

export interface ShutterSpeedResult {
  mode: CalcMode;
  sceneEv100: number;
  compensationEv: number;
  effectiveEv100: number;
  aperture: number;
  iso: number;
  shutterSeconds: number;
  shutterMs: number;
  shutterUs: number;
  shutterLabel: string;
  nearestStandardSeconds: number;
  nearestStandardLabel: string;
  stopsFromNearest: number;
  lightingLabel: string;
  lightingNote: string;
  cameraEv100: number;
  summaryText: string;
  explanation: string;
}

export interface ShutterSpeedFieldErrors {
  form?: string;
  customEv?: string;
  compensationEv?: string;
  customAperture?: string;
  customIso?: string;
  shutterSeconds?: string;
}

export function createDefaultInput(): ShutterSpeedInput {
  return {
    mode: 'shutter',
    lighting: 'bright-sun',
    customEv: '15',
    compensationEv: '0',
    aperturePreset: '4',
    customAperture: '4',
    isoPreset: '100',
    customIso: '100',
    shutterSeconds: '1/250',
  };
}

export function createEmptyInput(): ShutterSpeedInput {
  return createDefaultInput();
}

export function createBlankInput(): ShutterSpeedInput {
  return {
    mode: 'shutter',
    lighting: 'custom',
    customEv: '',
    compensationEv: '0',
    aperturePreset: 'custom',
    customAperture: '',
    isoPreset: 'custom',
    customIso: '',
    shutterSeconds: '',
  };
}
