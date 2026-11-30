/**
 * Pool Shock Calculator — theoretical chlorine dosage estimates.
 * Optional product cost is denomination-only (no FX).
 * Not a substitute for product-label directions or professional advice.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';
import type {
  LengthUnit,
  PoolShape,
  VolumeUnit,
} from '../pool-salt/types';
import { VOLUME_UNIT_LABELS } from '../pool-salt/types';

export type { LengthUnit, PoolShape, VolumeUnit };
export { VOLUME_UNIT_LABELS };

export type ShockType = 'cal-hypo' | 'liquid-chlorine';
export type CalcMode = 'breakpoint' | 'desired-increase';
export type LiquidStrengthMode = 'gL' | 'percent-density';

export const OZ_PER_G = 0.03527396195;
export const LB_PER_KG = 2.20462262185;
export const ML_PER_L = 1000;
export const US_FLOZ_PER_L = 33.8140227;
export const L_PER_US_GAL = 3.785411784;
export const DEFAULT_BREAKPOINT_FACTOR = 10;

export const SHOCK_TYPE_LABELS: Record<ShockType, string> = {
  'cal-hypo': 'Calcium Hypochlorite (Cal-Hypo)',
  'liquid-chlorine': 'Liquid Chlorine (Sodium Hypochlorite)',
};

export const MODE_LABELS: Record<CalcMode, string> = {
  breakpoint: 'Estimated breakpoint chlorination',
  'desired-increase': 'Desired free chlorine increase',
};

export interface PoolShockInput {
  mode: CalcMode;
  volume: string;
  volumeUnit: VolumeUnit;
  shockType: ShockType;
  tac: string;
  fac: string;
  granularPercent: string;
  liquidStrengthMode: LiquidStrengthMode;
  liquidAvailableGL: string;
  liquidPercent: string;
  liquidDensityGL: string;
  breakpointFactor: string;
  desiredIncreasePpm: string;
  showCost: boolean;
  currency: SupportedCurrency;
  packageSize: string;
  packageUnit: 'kg' | 'g' | 'L' | 'mL';
  pricePerPackage: string;
  showVolumeHelper: boolean;
  poolShape: PoolShape;
  lengthUnit: LengthUnit;
  length: string;
  width: string;
  depth: string;
  diameter: string;
  showCyaInfo: boolean;
  cyaPpm: string;
  showTempInfo: boolean;
  waterTempC: string;
}

export interface PoolShockBreakdown {
  volumeLiters: number;
  tacPpm: number;
  facPpm: number;
  cacPpm: number;
  chlorineIncreasePpm: number;
  availableChlorineG: number;
  availableChlorineKg: number;
  availableChlorineOz: number;
  availableChlorineLb: number;
  productMassG: number | null;
  productMassKg: number | null;
  productMassOz: number | null;
  productMassLb: number | null;
  productVolumeL: number | null;
  productVolumeMl: number | null;
  productVolumeFlOz: number | null;
  productVolumeGal: number | null;
  packagesExact: number | null;
  packagesToBuy: number | null;
  purchaseCost: number | null;
  helperVolumeLiters: number | null;
  chartChlorine: { label: string; value: number }[];
  chartIncrease: { label: string; value: number }[];
  chartProduct: { label: string; value: number }[];
}

export interface PoolShockResult {
  mode: CalcMode;
  shockType: ShockType;
  currency: SupportedCurrency;
  breakdown: PoolShockBreakdown;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type PoolShockFieldErrors = {
  form?: string;
  volume?: string;
  tac?: string;
  fac?: string;
  granularPercent?: string;
  liquidAvailableGL?: string;
  liquidPercent?: string;
  liquidDensityGL?: string;
  breakpointFactor?: string;
  desiredIncreasePpm?: string;
  packageSize?: string;
  pricePerPackage?: string;
  length?: string;
  width?: string;
  depth?: string;
  diameter?: string;
  cyaPpm?: string;
  waterTempC?: string;
};

export function createEmptyInput(): PoolShockInput {
  return {
    mode: 'desired-increase',
    volume: '10000',
    volumeUnit: 'L',
    shockType: 'cal-hypo',
    tac: '3',
    fac: '1',
    granularPercent: '65',
    liquidStrengthMode: 'gL',
    liquidAvailableGL: '100',
    liquidPercent: '12.5',
    liquidDensityGL: '1200',
    breakpointFactor: String(DEFAULT_BREAKPOINT_FACTOR),
    desiredIncreasePpm: '5',
    showCost: false,
    currency: DEFAULT_CURRENCY,
    packageSize: '1',
    packageUnit: 'kg',
    pricePerPackage: '10',
    showVolumeHelper: false,
    poolShape: 'rectangular',
    lengthUnit: 'm',
    length: '10',
    width: '5',
    depth: '2',
    diameter: '4',
    showCyaInfo: false,
    cyaPpm: '50',
    showTempInfo: false,
    waterTempC: '25',
  };
}

export function createBlankInput(): PoolShockInput {
  return {
    ...createEmptyInput(),
    volume: '',
    tac: '',
    fac: '',
    granularPercent: '',
    liquidAvailableGL: '',
    liquidPercent: '',
    liquidDensityGL: '',
    breakpointFactor: '',
    desiredIncreasePpm: '',
    packageSize: '',
    pricePerPackage: '',
    length: '',
    width: '',
    depth: '',
    diameter: '',
    cyaPpm: '',
    waterTempC: '',
  };
}
