/** Historical educational mask vs no-mask community comparison (2020-era). */

export type MaskMaterial =
  | 'cotton'
  | 'silk'
  | 'flannel'
  | 'chiffon'
  | 'surgical'
  | 'n95'
  | 'custom';

export interface MaskVsNoMaskInput {
  wearsMask: 'yes' | 'no';
  material: MaskMaterial;
  filtrationPctRaw: string;
  r0Raw: string;
  percentWearingRaw: string;
}

export interface ChartPoint {
  day: number;
  withMask: number;
  withoutMask: number;
}

export interface MaskVsNoMaskResult {
  filtrationFraction: number;
  r0: number;
  adoptionFraction: number;
  re: number;
  peopleWithoutMask: number;
  peopleWithMask: number;
  peopleProtected: number;
  livesSaved: number;
  points: ChartPoint[];
  wearsMask: boolean;
  disclaimer: string;
  sourceNote: string;
}

export type MaskVsNoMaskFieldErrors = {
  filtrationPctRaw?: string;
  r0Raw?: string;
  percentWearingRaw?: string;
};

/** Default filtration % by material (Konda et al. ACS Nano 2020 / Omni educational defaults). */
export const MATERIAL_FILTRATION_PCT: Record<Exclude<MaskMaterial, 'custom'>, number> = {
  cotton: 80,
  silk: 54,
  flannel: 57,
  chiffon: 67,
  surgical: 70,
  n95: 95,
};

export function createDefaultInput(): MaskVsNoMaskInput {
  return {
    wearsMask: 'yes',
    material: 'cotton',
    filtrationPctRaw: String(MATERIAL_FILTRATION_PCT.cotton),
    r0Raw: '2.5',
    percentWearingRaw: '100',
  };
}

export function createEmptyInput(): MaskVsNoMaskInput {
  return {
    wearsMask: 'yes',
    material: 'cotton',
    filtrationPctRaw: '',
    r0Raw: '',
    percentWearingRaw: '',
  };
}

export function inputsEqual(a: MaskVsNoMaskInput, b: MaskVsNoMaskInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
