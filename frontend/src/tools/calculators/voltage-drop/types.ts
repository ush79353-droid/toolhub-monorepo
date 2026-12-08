import type { NecConduit, NecMaterial } from './nec-table9';

export type CalcMode = 'nec' | 'estimated' | 'other';
export type Phase = 'dc' | 'single' | 'three';
export type DistanceUnit = 'm' | 'ft';
export type ImpedanceUnit = 'ohm_m' | 'ohm_km' | 'ohm_1000ft';

/** Estimated / Other wire size: AWG −3…40 (4/0…40). */
export type EstWireSizeId = string;

export interface VoltageDropInput {
  mode: CalcMode;
  material: NecMaterial;
  wireSize: string;
  conduit: NecConduit;
  powerFactor: string;
  voltage: string;
  phase: Phase;
  conductorSets: string;
  distance: string;
  distanceUnit: DistanceUnit;
  loadCurrent: string;
  temperatureC: string;
  customResistance: string;
  customReactance: string;
  impedanceUnit: ImpedanceUnit;
  customDescription: string;
}

export interface VoltageDropResult {
  mode: CalcMode;
  methodLabel: string;
  voltageDropV: number;
  voltageDropPercent: number;
  sourceVoltage: number;
  receivingVoltage: number;
  loadCurrent: number;
  material: string;
  wireSizeLabel: string;
  phaseLabel: string;
  distanceOneWay: number;
  distanceUnit: DistanceUnit;
  resistancePerUnit: number;
  reactancePerUnit: number;
  resistanceUnitLabel: string;
  powerFactor: number | null;
  conductorSets: number;
  guidelineNote: string;
  primaryLabel: string;
  primaryValue: string;
  breakdown: string;
  summaryText: string;
}

export interface VoltageDropFieldErrors {
  form?: string;
  material?: string;
  wireSize?: string;
  powerFactor?: string;
  voltage?: string;
  distance?: string;
  loadCurrent?: string;
  customResistance?: string;
  customReactance?: string;
  temperatureC?: string;
}

export const MODEL_NOTE =
  'NEC mode uses NFPA 70 Chapter 9 Table 9 (AC R/X at 75°C) and Table 8 (DC R). Estimated mode uses IEC 60228 resistivity × ASTM B258 area (X = 0). Other mode uses your R/X. Educational estimate only — not a code compliance determination.';

export const DISCLAIMER =
  'Educational circuit estimate only. Not a substitute for a qualified electrician, AHJ review, or the current NEC edition for your installation.';

export const GUIDANCE_NOTE =
  'Estimate voltage drop from wire data, phase, power factor, distance, and load. NEC Data uses code tables; Estimated Resistance uses ρ·L/A; Other accepts manufacturer R/X.';

export const MODE_LABEL: Record<CalcMode, string> = {
  nec: 'NEC data',
  estimated: 'Estimated resistance',
  other: 'Other',
};

export const PHASE_LABEL: Record<Phase, string> = {
  dc: 'DC',
  single: 'AC single phase',
  three: 'AC three phase',
};

export function createDefaultInput(): VoltageDropInput {
  return {
    mode: 'nec',
    material: 'copper',
    wireSize: '3',
    conduit: 'steel',
    powerFactor: '0.85',
    voltage: '120',
    phase: 'single',
    conductorSets: '1',
    distance: '500',
    distanceUnit: 'm',
    loadCurrent: '1',
    temperatureC: '75',
    customResistance: '0.25',
    customReactance: '0.05',
    impedanceUnit: 'ohm_1000ft',
    customDescription: 'Custom conductor',
  };
}

export function createBlankInput(mode: CalcMode = 'nec'): VoltageDropInput {
  return {
    ...createDefaultInput(),
    mode,
    powerFactor: '',
    voltage: '',
    distance: '',
    loadCurrent: '',
    temperatureC: '',
    customResistance: '',
    customReactance: '',
  };
}
