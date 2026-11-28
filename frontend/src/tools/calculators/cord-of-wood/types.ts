/**
 * Cord of Wood Calculator — stacked firewood volume, full/face cords, optional cost.
 * Internal volume: cubic feet. Species does not change cord volume.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type LengthUnit = 'ft' | 'in' | 'm' | 'cm' | 'yd';

export type PricingUnit = 'cord' | 'face-cord' | 'cubic-foot' | 'cubic-meter';

export type WoodType =
  | 'oak'
  | 'maple'
  | 'hickory'
  | 'ash'
  | 'birch'
  | 'pine'
  | 'spruce'
  | 'fir'
  | 'mixed-hardwood'
  | 'mixed-softwood'
  | 'other';

export type MoistureCondition = 'green' | 'seasoned' | 'kiln-dried' | 'custom';

export type EnergyUnit = 'btu' | 'mmbtu' | 'kwh';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  ft: 'ft',
  in: 'in',
  m: 'm',
  cm: 'cm',
  yd: 'yd',
};

export const LENGTH_UNITS: readonly LengthUnit[] = [
  'ft',
  'in',
  'm',
  'cm',
  'yd',
];

export const LOG_LENGTH_PRESETS = [12, 14, 16, 18, 20, 24] as const;

export const PRICING_UNIT_LABELS: Record<PricingUnit, string> = {
  cord: 'Per full cord',
  'face-cord': 'Per face cord',
  'cubic-foot': 'Per cubic foot',
  'cubic-meter': 'Per cubic meter',
};

export const WOOD_TYPE_LABELS: Record<WoodType, string> = {
  oak: 'Oak',
  maple: 'Maple',
  hickory: 'Hickory',
  ash: 'Ash',
  birch: 'Birch',
  pine: 'Pine',
  spruce: 'Spruce',
  fir: 'Fir',
  'mixed-hardwood': 'Mixed Hardwood',
  'mixed-softwood': 'Mixed Softwood',
  other: 'Other',
};

export const MOISTURE_LABELS: Record<MoistureCondition, string> = {
  green: 'Green',
  seasoned: 'Seasoned',
  'kiln-dried': 'Kiln-dried',
  custom: 'Custom',
};

/** Illustrative lb/cord defaults — editable, not universal. */
export const ILLUSTRATIVE_WEIGHT_LB_PER_CORD: Record<
  Exclude<MoistureCondition, 'custom'>,
  number
> = {
  green: 4500,
  seasoned: 3500,
  'kiln-dried': 3000,
};

export const DEFAULT_LENGTH = '8';
export const DEFAULT_HEIGHT = '4';
export const DEFAULT_WIDTH = '4';
export const DEFAULT_LOG_INCHES = 16;
export const FULL_CORD_FT3 = 128;

export interface WoodStackDraft {
  id: string;
  length: string;
  height: string;
  width: string;
  unit: LengthUnit;
}

export interface CordOfWoodInput {
  stacks: WoodStackDraft[];
  logLengthPreset: string; // '12'|'14'|…|'custom'
  customLogLengthIn: string;
  showCost: boolean;
  currency: SupportedCurrency;
  price: string;
  pricingUnit: PricingUnit;
  delivery: string;
  stackingFee: string;
  otherFees: string;
  taxRate: string;
  showAdvanced: boolean;
  woodType: WoodType;
  moisture: MoistureCondition;
  weightPerCordLb: string;
  showEnergy: boolean;
  energyPerCord: string;
  energyUnit: EnergyUnit;
  stoveEfficiency: string;
}

export interface StackResult {
  id: string;
  volumeFt3: number;
  volumeM3: number;
}

export interface CordOfWoodResult {
  stacks: StackResult[];
  totalVolumeFt3: number;
  totalVolumeM3: number;
  totalVolumeYd3: number;
  fullCords: number;
  fullCordPercentage: number;
  referenceLogLengthIn: number;
  referenceFaceCordVolumeFt3: number;
  faceCords: number;
  faceCordPercentage: number;
  woodCost: number | null;
  delivery: number;
  stackingFee: number;
  otherFees: number;
  tax: number;
  estimatedTotalCost: number | null;
  currency: SupportedCurrency;
  estimatedWeightLb: number | null;
  estimatedEnergyBtu: number | null;
  usefulEnergyBtu: number | null;
  woodType: WoodType;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type CordOfWoodFieldErrors = {
  stacks?: Record<string, { length?: string; height?: string; width?: string }>;
  customLogLengthIn?: string;
  price?: string;
  delivery?: string;
  stackingFee?: string;
  otherFees?: string;
  taxRate?: string;
  weightPerCordLb?: string;
  energyPerCord?: string;
  stoveEfficiency?: string;
  form?: string;
};

let stackSeq = 0;
export function nextStackId(): string {
  stackSeq += 1;
  return `stack-${stackSeq}-${Date.now().toString(36)}`;
}

export function createStack(
  overrides?: Partial<WoodStackDraft>,
): WoodStackDraft {
  return {
    id: nextStackId(),
    length: DEFAULT_LENGTH,
    height: DEFAULT_HEIGHT,
    width: DEFAULT_WIDTH,
    unit: 'ft',
    ...overrides,
  };
}

export function createEmptyInput(): CordOfWoodInput {
  return {
    stacks: [createStack({ id: 'stack-default' })],
    logLengthPreset: String(DEFAULT_LOG_INCHES),
    customLogLengthIn: '',
    showCost: false,
    currency: 'USD',
    price: '300',
    pricingUnit: 'cord',
    delivery: '0',
    stackingFee: '0',
    otherFees: '0',
    taxRate: '0',
    showAdvanced: false,
    woodType: 'mixed-hardwood',
    moisture: 'seasoned',
    weightPerCordLb: String(ILLUSTRATIVE_WEIGHT_LB_PER_CORD.seasoned),
    showEnergy: false,
    energyPerCord: '20000000',
    energyUnit: 'btu',
    stoveEfficiency: '70',
  };
}

export function createBlankInput(): CordOfWoodInput {
  const blank = createEmptyInput();
  blank.stacks = [
    createStack({
      id: 'stack-blank',
      length: '',
      height: '',
      width: '',
    }),
  ];
  blank.price = '';
  blank.delivery = '';
  blank.stackingFee = '';
  blank.otherFees = '';
  blank.taxRate = '';
  blank.weightPerCordLb = '';
  blank.energyPerCord = '';
  blank.stoveEfficiency = '';
  blank.customLogLengthIn = '';
  blank.showCost = false;
  blank.showAdvanced = false;
  blank.showEnergy = false;
  return blank;
}
