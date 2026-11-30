/**
 * Gas vs Electric Dryer Calculator — operating cost comparison.
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type PowerUnit = 'W' | 'kW';
export type TimeUnit = 'min' | 'h';
export type EnergyPerLoadUnit = 'Wh' | 'kWh';
export type GasEnergyUnit = 'Btu' | 'kBtu' | 'therm' | 'MJ' | 'kWh';
export type GasPriceUnit = 'per-therm' | 'per-kWh' | 'per-MMBtu' | 'per-MJ';
export type ConsumptionMode = 'from-power' | 'manual';

export const POWER_UNIT_LABELS: Record<PowerUnit, string> = {
  W: 'W',
  kW: 'kW',
};

export const TIME_UNIT_LABELS: Record<TimeUnit, string> = {
  min: 'Minutes',
  h: 'Hours',
};

export const ENERGY_PER_LOAD_LABELS: Record<EnergyPerLoadUnit, string> = {
  Wh: 'Wh/load',
  kWh: 'kWh/load',
};

export const GAS_ENERGY_LABELS: Record<GasEnergyUnit, string> = {
  Btu: 'Btu/load',
  kBtu: 'kBtu/load',
  therm: 'therm/load',
  MJ: 'MJ/load',
  kWh: 'kWh thermal/load',
};

export const GAS_PRICE_LABELS: Record<GasPriceUnit, string> = {
  'per-therm': '/therm',
  'per-kWh': '/kWh thermal',
  'per-MMBtu': '/MMBtu',
  'per-MJ': '/MJ',
};

export const DAYS_PER_YEAR = 365.2425;

export interface DryerCostInput {
  currency: SupportedCurrency;
  cycleDuration: string;
  cycleUnit: TimeUnit;
  loadsPerWeek: string;
  electricMode: ConsumptionMode;
  electricPower: string;
  electricPowerUnit: PowerUnit;
  electricKWhPerLoad: string;
  electricityPrice: string;
  gasElecMode: ConsumptionMode;
  gasElectricalPower: string;
  gasElectricalPowerUnit: PowerUnit;
  gasElecKWhPerLoad: string;
  gasThermalMode: ConsumptionMode;
  gasThermalPower: string;
  gasThermalPowerUnit: PowerUnit; // thermal kW or W
  gasEnergyPerLoad: string;
  gasEnergyUnit: GasEnergyUnit;
  gasPrice: string;
  gasPriceUnit: GasPriceUnit;
  showLongTerm: boolean;
  showPurchase: boolean;
  electricPurchase: string;
  gasPurchase: string;
  gasInstallExtra: string;
}

export interface DryerOperatingCost {
  electricityPerLoadKWh: number;
  gasEnergyPerLoadKWh: number;
  electricityCostPerLoad: number;
  gasCostPerLoad: number;
  totalCostPerLoad: number;
  weeklyCost: number;
  monthlyCost: number;
  annualCost: number;
  annualElectricityKWh: number;
  annualGasKWh: number;
}

export interface LongTermCost {
  years: number;
  electric: number;
  gas: number;
}

export interface PaybackResult {
  initialDelta: number;
  annualSavings: number;
  paybackYears: number | null;
  message: string;
}

export interface DryerComparisonResult {
  currency: SupportedCurrency;
  cyclesPerYear: number;
  cyclesPerMonth: number;
  electric: DryerOperatingCost;
  gas: DryerOperatingCost;
  annualCostDifference: number;
  percentageDifference: number | null;
  cheaperDryer: 'electric' | 'gas' | 'equal';
  longTerm: LongTermCost[];
  payback: PaybackResult | null;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type DryerFieldErrors = {
  cycleDuration?: string;
  loadsPerWeek?: string;
  electricPower?: string;
  electricKWhPerLoad?: string;
  electricityPrice?: string;
  gasElectricalPower?: string;
  gasElecKWhPerLoad?: string;
  gasThermalPower?: string;
  gasEnergyPerLoad?: string;
  gasPrice?: string;
  electricPurchase?: string;
  gasPurchase?: string;
  gasInstallExtra?: string;
  form?: string;
};

export function createEmptyInput(): DryerCostInput {
  return {
    currency: DEFAULT_CURRENCY,
    cycleDuration: '60',
    cycleUnit: 'min',
    loadsPerWeek: '5',
    electricMode: 'from-power',
    electricPower: '3',
    electricPowerUnit: 'kW',
    electricKWhPerLoad: '',
    electricityPrice: '0.12',
    gasElecMode: 'from-power',
    gasElectricalPower: '0.3',
    gasElectricalPowerUnit: 'kW',
    gasElecKWhPerLoad: '',
    gasThermalMode: 'from-power',
    gasThermalPower: '6.448',
    gasThermalPowerUnit: 'kW',
    gasEnergyPerLoad: '',
    gasEnergyUnit: 'kWh',
    gasPrice: '0.03',
    gasPriceUnit: 'per-kWh',
    showLongTerm: false,
    showPurchase: false,
    electricPurchase: '',
    gasPurchase: '',
    gasInstallExtra: '0',
  };
}

export function createBlankInput(): DryerCostInput {
  return {
    ...createEmptyInput(),
    cycleDuration: '',
    loadsPerWeek: '',
    electricPower: '',
    electricKWhPerLoad: '',
    electricityPrice: '',
    gasElectricalPower: '',
    gasElecKWhPerLoad: '',
    gasThermalPower: '',
    gasEnergyPerLoad: '',
    gasPrice: '',
    electricPurchase: '',
    gasPurchase: '',
    gasInstallExtra: '',
  };
}
