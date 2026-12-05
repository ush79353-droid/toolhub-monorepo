/**
 * Battery Life Calculator — usable capacity / average consumption.
 * Modes: continuous vs awake/sleep; current (mA) vs wattage (needs V).
 */

export const MODEL_NOTE =
  'Life = usable capacity ÷ average consumption. Usable = capacity × (1 − safety%). Awake/sleep uses time-weighted average current or power. Wattage mode needs battery voltage (Wh = Ah × V).';

export const DISCLAIMER =
  'Planning estimate only. Real runtime varies with temperature, age, C-rate, BMS cutoffs, and load profile. Not a substitute for manufacturer data.';

export const GUIDANCE_NOTE =
  'Enter capacity and discharge safety, choose continuous or awake/sleep, then current draw or wattage. Defaults: 5000 mAh · 20% safety · continuous · current.';

export type CapacityUnit = 'mAh' | 'Ah';
export type TimeUnit = 's' | 'min' | 'h';
export type OperatingMode = 'continuous' | 'awake-sleep';
export type ConsumptionMode = 'current' | 'wattage';

export const CAPACITY_UNITS: readonly CapacityUnit[] = ['mAh', 'Ah'];
export const TIME_UNITS: readonly TimeUnit[] = ['s', 'min', 'h'];

export interface BatteryLifeInput {
  capacity: string;
  capacityUnit: CapacityUnit;
  dischargeSafety: string;
  operatingMode: OperatingMode;
  consumptionMode: ConsumptionMode;
  /** Continuous current (mA) or power (W). */
  deviceCurrentMa: string;
  devicePowerW: string;
  batteryVoltage: string;
  /** Awake/sleep */
  awakeTime: string;
  awakeTimeUnit: TimeUnit;
  sleepTime: string;
  sleepTimeUnit: TimeUnit;
  awakeCurrentMa: string;
  sleepCurrentMa: string;
  awakePowerW: string;
  sleepPowerW: string;
}

export interface BatteryLifeResult {
  capacityMah: number;
  usableCapacityMah: number;
  dischargeSafetyPercent: number;
  operatingMode: OperatingMode;
  consumptionMode: ConsumptionMode;
  averageCurrentMa: number | null;
  averagePowerW: number | null;
  usableEnergyWh: number | null;
  lifeHours: number;
  lifeFormatted: string;
  explanation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type BlFieldErrors = {
  form?: string;
  capacity?: string;
  dischargeSafety?: string;
  deviceCurrentMa?: string;
  devicePowerW?: string;
  batteryVoltage?: string;
  awakeTime?: string;
  sleepTime?: string;
  awakeCurrentMa?: string;
  sleepCurrentMa?: string;
  awakePowerW?: string;
  sleepPowerW?: string;
};

export function createEmptyInput(): BatteryLifeInput {
  return {
    capacity: '5000',
    capacityUnit: 'mAh',
    dischargeSafety: '20',
    operatingMode: 'continuous',
    consumptionMode: 'current',
    deviceCurrentMa: '500',
    devicePowerW: '1.85',
    batteryVoltage: '3.7',
    awakeTime: '2',
    awakeTimeUnit: 'h',
    sleepTime: '8',
    sleepTimeUnit: 'h',
    awakeCurrentMa: '200',
    sleepCurrentMa: '10',
    awakePowerW: '0.74',
    sleepPowerW: '0.037',
  };
}

export function createBlankInput(): BatteryLifeInput {
  return {
    ...createEmptyInput(),
    capacity: '',
    dischargeSafety: '',
    deviceCurrentMa: '',
    devicePowerW: '',
    batteryVoltage: '',
    awakeTime: '',
    sleepTime: '',
    awakeCurrentMa: '',
    sleepCurrentMa: '',
    awakePowerW: '',
    sleepPowerW: '',
  };
}
