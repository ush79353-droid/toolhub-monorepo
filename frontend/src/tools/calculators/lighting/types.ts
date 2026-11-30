/**
 * Lighting Calculator — lux/lumens, bulb count, reverse illuminance, energy.
 * Currency is denomination-only (no FX) for optional electricity cost.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type CalcMode = 'design' | 'reverse';
export type IllumUnit = 'lux' | 'fc';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft' | 'yd';
export type AreaUnit = 'sqm' | 'sqft';
export type AreaSource = 'dimensions' | 'area';
export type BulbLumenMode = 'from-efficacy' | 'direct';

export type LightingType =
  | 'ambient'
  | 'task'
  | 'accent'
  | 'basic'
  | 'office'
  | 'reading'
  | 'kitchen'
  | 'bathroom'
  | 'bedroom'
  | 'living-room'
  | 'dining-room'
  | 'hallway'
  | 'garage'
  | 'workshop'
  | 'classroom'
  | 'retail'
  | 'custom';

export type BulbType =
  | 'led'
  | 'incandescent'
  | 'halogen'
  | 'cfl'
  | 'fluorescent'
  | 'custom';

/** lux ↔ fc and m² ↔ ft² */
export const LUX_PER_FC = 10.7639104167;
export const SQFT_PER_SQM = 10.7639104167;
export const CM_PER_M = 100;
export const CM_PER_MM = 0.1;
export const CM_PER_IN = 2.54;
export const CM_PER_FT = 30.48;
export const CM_PER_YD = 91.44;
export const DAYS_PER_YEAR = 365;
export const DAYS_PER_AVG_MONTH = 365.2425 / 12;

export const LIGHTING_TYPE_LABELS: Record<LightingType, string> = {
  ambient: 'Ambient lighting',
  task: 'Task lighting',
  accent: 'Accent lighting',
  basic: 'Basic lighting',
  office: 'Office lighting',
  reading: 'Reading lighting',
  kitchen: 'Kitchen lighting',
  bathroom: 'Bathroom lighting',
  bedroom: 'Bedroom lighting',
  'living-room': 'Living room lighting',
  'dining-room': 'Dining room lighting',
  hallway: 'Hallway lighting',
  garage: 'Garage lighting',
  workshop: 'Workshop lighting',
  classroom: 'Classroom lighting',
  retail: 'Retail lighting',
  custom: 'Custom lighting',
};

/** Midpoint lux presets — planning examples, not code compliance. */
export const LIGHTING_LUX_PRESETS: Record<
  Exclude<LightingType, 'custom'>,
  number
> = {
  ambient: 150,
  task: 500,
  accent: 250,
  basic: 431,
  office: 400,
  reading: 400,
  kitchen: 250,
  bathroom: 250,
  bedroom: 150,
  'living-room': 200,
  'dining-room': 150,
  hallway: 75,
  garage: 200,
  workshop: 500,
  classroom: 400,
  retail: 500,
};

export const BULB_TYPE_LABELS: Record<BulbType, string> = {
  led: 'LED',
  incandescent: 'Incandescent',
  halogen: 'Halogen',
  cfl: 'CFL',
  fluorescent: 'Fluorescent',
  custom: 'Custom',
};

/** Illustrative lm/W examples — editable. */
export const BULB_EFFICACY_PRESETS: Record<
  Exclude<BulbType, 'custom'>,
  number
> = {
  led: 100,
  incandescent: 15,
  halogen: 20,
  cfl: 60,
  fluorescent: 80,
};

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
  yd: 'yd',
};

export const AREA_UNIT_LABELS: Record<AreaUnit, string> = {
  sqm: 'm²',
  sqft: 'ft²',
};

export interface LightingGrid {
  rows: number;
  cols: number;
  spacingXCm: number;
  spacingYCm: number;
  marginXCm: number;
  marginYCm: number;
  lengthCm: number;
  widthCm: number;
  bulbCount: number;
}

export interface LightingInput {
  mode: CalcMode;
  currency: SupportedCurrency;
  lightingType: LightingType;
  targetIllum: string;
  illumUnit: IllumUnit;
  areaSource: AreaSource;
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  area: string;
  areaUnit: AreaUnit;
  showAdvanced: boolean;
  utilizationFactor: string;
  maintenanceFactor: string;
  bulbType: BulbType;
  bulbLumenMode: BulbLumenMode;
  efficacy: string;
  wattsPerBulb: string;
  lumensPerBulb: string;
  // Reverse mode
  reverseBulbs: string;
  // Energy optional
  showEnergy: boolean;
  hoursPerDay: string;
  electricityRate: string;
  daysPerMonth: string;
}

export interface LightingBreakdown {
  roomAreaM2: number;
  targetLux: number;
  requiredAreaLumens: number;
  requiredLampLumens: number;
  utilizationFactor: number;
  maintenanceFactor: number;
  lumensPerBulb: number;
  efficacyLmPerW: number | null;
  wattsPerBulb: number;
  bulbsRequired: number;
  installedLumens: number;
  estimatedLux: number;
  estimatedFc: number;
  totalPowerWatts: number;
  dailyEnergyKwh: number;
  monthlyEnergyKwh: number;
  annualEnergyKwh: number;
  dailyElectricityCost: number;
  monthlyElectricityCost: number;
  annualElectricityCost: number;
  lumenSurplus: number;
  grid: LightingGrid | null;
  chartLumens: { label: string; value: number }[];
  chartEfficacy: { label: string; value: number }[];
}

export interface LightingResult {
  mode: CalcMode;
  currency: SupportedCurrency;
  breakdown: LightingBreakdown;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type LightingFieldErrors = {
  form?: string;
  targetIllum?: string;
  length?: string;
  width?: string;
  area?: string;
  utilizationFactor?: string;
  maintenanceFactor?: string;
  efficacy?: string;
  wattsPerBulb?: string;
  lumensPerBulb?: string;
  reverseBulbs?: string;
  hoursPerDay?: string;
  electricityRate?: string;
  daysPerMonth?: string;
};

export function createEmptyInput(): LightingInput {
  return {
    mode: 'design',
    currency: DEFAULT_CURRENCY,
    lightingType: 'basic',
    targetIllum: '431',
    illumUnit: 'lux',
    areaSource: 'dimensions',
    length: '5',
    lengthUnit: 'm',
    width: '4',
    widthUnit: 'm',
    area: '20',
    areaUnit: 'sqm',
    showAdvanced: false,
    utilizationFactor: '1',
    maintenanceFactor: '1',
    bulbType: 'led',
    bulbLumenMode: 'from-efficacy',
    efficacy: '100',
    wattsPerBulb: '10',
    lumensPerBulb: '800',
    reverseBulbs: '6',
    showEnergy: false,
    hoursPerDay: '5',
    electricityRate: '30',
    daysPerMonth: '30',
  };
}

export function createBlankInput(): LightingInput {
  return {
    ...createEmptyInput(),
    targetIllum: '',
    length: '',
    width: '',
    area: '',
    utilizationFactor: '',
    maintenanceFactor: '',
    efficacy: '',
    wattsPerBulb: '',
    lumensPerBulb: '',
    reverseBulbs: '',
    hoursPerDay: '',
    electricityRate: '',
    daysPerMonth: '',
  };
}
