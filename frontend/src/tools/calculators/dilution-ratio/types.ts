/**
 * Dilution Ratio Calculator — concentrate/solvent mixing quantities.
 * Mixing volumes are additive approximations for everyday use; not lab chemistry.
 */

export type VolumeUnit =
  | 'uL'
  | 'mL'
  | 'L'
  | 'cm3'
  | 'us-fl-oz'
  | 'us-cup'
  | 'us-pint'
  | 'us-quart'
  | 'us-gal'
  | 'imp-fl-oz'
  | 'imp-pint'
  | 'imp-gal';

export type RatioConvention =
  | 'concentrate-to-solvent'
  | 'concentrate-to-final';

export type CalcMode =
  | 'from-final'
  | 'from-concentrate'
  | 'from-solvent'
  | 'from-volumes'
  | 'dilution-factor';

export const VOLUME_UNIT_LABELS: Record<VolumeUnit, string> = {
  uL: 'µL',
  mL: 'mL',
  L: 'L',
  cm3: 'cm³',
  'us-fl-oz': 'US fl oz',
  'us-cup': 'US cup',
  'us-pint': 'US pint',
  'us-quart': 'US quart',
  'us-gal': 'US gal',
  'imp-fl-oz': 'Imp fl oz',
  'imp-pint': 'Imp pint',
  'imp-gal': 'Imp gal',
};

export const VOLUME_UNITS: readonly VolumeUnit[] = [
  'uL',
  'mL',
  'L',
  'cm3',
  'us-fl-oz',
  'us-cup',
  'us-pint',
  'us-quart',
  'us-gal',
  'imp-fl-oz',
  'imp-pint',
  'imp-gal',
];

export const CONVENTION_LABELS: Record<RatioConvention, string> = {
  'concentrate-to-solvent': 'Concentrate : Solvent',
  'concentrate-to-final': 'Concentrate : Final solution',
};

export const MODE_LABELS: Record<CalcMode, string> = {
  'from-final': 'From final volume + ratio',
  'from-concentrate': 'From concentrate + ratio',
  'from-solvent': 'From solvent + ratio',
  'from-volumes': 'From concentrate + solvent volumes',
  'dilution-factor': 'Dilution factor (Vc & Vf)',
};

export const RATIO_PRESETS = [
  '1:1',
  '1:2',
  '1:3',
  '1:4',
  '1:5',
  '1:10',
  '1:20',
  '1:25',
  '1:32',
  '1:50',
  '1:64',
  '1:100',
  '1:128',
  '1:200',
  '1:256',
  '1:500',
  '1:1000',
  'custom',
] as const;

export const CHART_RATIOS = [
  '1:1',
  '1:2',
  '1:3',
  '1:4',
  '1:5',
  '1:10',
  '1:20',
  '1:50',
  '1:100',
] as const;

export interface DilutionRatioInput {
  convention: RatioConvention;
  mode: CalcMode;
  ratioPreset: string;
  concentrateParts: string;
  otherParts: string;
  volumeUnit: VolumeUnit;
  finalVolume: string;
  concentrateVolume: string;
  solventVolume: string;
  chartFinalVolume: string;
  chartUnit: VolumeUnit;
}

export interface DilutionChartRow {
  ratio: string;
  concentrateDisplay: string;
  solventDisplay: string;
  concentrateLiters: number;
  solventLiters: number;
}

export interface DilutionRatioResult {
  convention: RatioConvention;
  mode: CalcMode;
  volumeUnit: VolumeUnit;
  concentrateParts: number;
  otherParts: number;
  finalVolumeLiters: number;
  concentrateVolumeLiters: number;
  solventVolumeLiters: number;
  concentratePercentage: number;
  solventPercentage: number;
  dilutionFactor: number;
  concentrateToSolventRatio: string;
  concentrateToFinalRatio: string;
  simplifiedConcentrateToSolvent: string;
  chart: DilutionChartRow[];
  mixingSteps: string[];
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type DilutionRatioFieldErrors = {
  concentrateParts?: string;
  otherParts?: string;
  finalVolume?: string;
  concentrateVolume?: string;
  solventVolume?: string;
  chartFinalVolume?: string;
  form?: string;
};

export function createEmptyInput(): DilutionRatioInput {
  return {
    convention: 'concentrate-to-solvent',
    mode: 'from-final',
    ratioPreset: '1:4',
    concentrateParts: '1',
    otherParts: '4',
    volumeUnit: 'mL',
    finalVolume: '1000',
    concentrateVolume: '',
    solventVolume: '',
    chartFinalVolume: '1000',
    chartUnit: 'mL',
  };
}

export function createBlankInput(): DilutionRatioInput {
  return {
    ...createEmptyInput(),
    concentrateParts: '',
    otherParts: '',
    finalVolume: '',
    concentrateVolume: '',
    solventVolume: '',
    chartFinalVolume: '',
    ratioPreset: 'custom',
  };
}
