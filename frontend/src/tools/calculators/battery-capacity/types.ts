/**
 * Battery Capacity Calculator — Wh = V × Ah; C-rate, charge/discharge time, runtime.
 * Internal: V, A, Ah, Wh, hours; efficiency/DoD/SOC as fractions.
 */

export const MODEL_NOTE =
  'Stored energy E (Wh) = V × Q (Ah). C-rate = I/Q. Charge time ≈ Q×(SOCtarget−SOCinit)/(I×η). Runtime uses usable capacity (DoD) or usable energy ÷ load. Estimates only.';

export const DISCLAIMER =
  'Theoretical estimates for education. Real capacity, charge time, and runtime depend on chemistry, temperature, age, C-rate Peukert effects, BMS limits, and charger profile.';

export const GUIDANCE_NOTE =
  'Enter voltage and capacity to get stored energy. Open Other battery parameters for C-rate, charge/discharge time, and runtime. Defaults: 12 V · 100 Ah.';

export type VoltageUnit = 'mV' | 'V' | 'kV';
export type CapacityUnit = 'mAh' | 'Ah';
export type EnergyUnit = 'Wh' | 'kWh';
export type CurrentUnit = 'mA' | 'A';

export const VOLTAGE_UNITS: readonly VoltageUnit[] = ['mV', 'V', 'kV'];
export const CAPACITY_UNITS: readonly CapacityUnit[] = ['mAh', 'Ah'];
export const ENERGY_UNITS: readonly EnergyUnit[] = ['Wh', 'kWh'];
export const CURRENT_UNITS: readonly CurrentUnit[] = ['mA', 'A'];

export interface BatteryCapacityInput {
  voltage: string;
  voltageUnit: VoltageUnit;
  capacity: string;
  capacityUnit: CapacityUnit;
  energyUnit: EnergyUnit;
  otherOpen: boolean;
  /** Optional further params (string fields; empty = skip that metric). */
  current: string;
  currentUnit: CurrentUnit;
  cRate: string;
  chargeCurrent: string;
  chargeCurrentUnit: CurrentUnit;
  initialSoc: string;
  targetSoc: string;
  efficiency: string;
  dischargeCurrent: string;
  dischargeCurrentUnit: CurrentUnit;
  depthOfDischarge: string;
  loadCurrent: string;
  loadCurrentUnit: CurrentUnit;
  loadPower: string;
  runtimeMode: 'current' | 'power';
}

export interface BatteryCapacityResult {
  voltageV: number;
  capacityAh: number;
  storedEnergyWh: number;
  displayEnergy: number;
  energyUnit: EnergyUnit;
  displayEnergyText: string;
  cRate: number | null;
  dischargeCurrentA: number | null;
  chargingTimeHours: number | null;
  chargingTimeText: string | null;
  dischargeTimeHours: number | null;
  dischargeTimeText: string | null;
  usableCapacityAh: number | null;
  usableEnergyWh: number | null;
  runtimeHours: number | null;
  runtimeText: string | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type BcFieldErrors = {
  form?: string;
  voltage?: string;
  capacity?: string;
  current?: string;
  cRate?: string;
  chargeCurrent?: string;
  initialSoc?: string;
  targetSoc?: string;
  efficiency?: string;
  dischargeCurrent?: string;
  depthOfDischarge?: string;
  loadCurrent?: string;
  loadPower?: string;
};

export function createEmptyInput(): BatteryCapacityInput {
  return {
    voltage: '12',
    voltageUnit: 'V',
    capacity: '100',
    capacityUnit: 'Ah',
    energyUnit: 'Wh',
    otherOpen: false,
    current: '50',
    currentUnit: 'A',
    cRate: '0.5',
    chargeCurrent: '20',
    chargeCurrentUnit: 'A',
    initialSoc: '20',
    targetSoc: '100',
    efficiency: '90',
    dischargeCurrent: '20',
    dischargeCurrentUnit: 'A',
    depthOfDischarge: '80',
    loadCurrent: '10',
    loadCurrentUnit: 'A',
    loadPower: '100',
    runtimeMode: 'current',
  };
}

export function createBlankInput(): BatteryCapacityInput {
  return {
    ...createEmptyInput(),
    voltage: '',
    capacity: '',
    current: '',
    cRate: '',
    chargeCurrent: '',
    initialSoc: '',
    targetSoc: '',
    efficiency: '',
    dischargeCurrent: '',
    depthOfDischarge: '',
    loadCurrent: '',
    loadPower: '',
  };
}

/** Example presets for the UI. */
export const EXAMPLE_PRESETS = [
  {
    id: 'medical',
    label: 'Medical device (12 V · 7 Ah)',
    voltage: '12',
    voltageUnit: 'V' as VoltageUnit,
    capacity: '7',
    capacityUnit: 'Ah' as CapacityUnit,
  },
  {
    id: 'drone',
    label: 'Drone (11.1 V · 2200 mAh)',
    voltage: '11.1',
    voltageUnit: 'V' as VoltageUnit,
    capacity: '2200',
    capacityUnit: 'mAh' as CapacityUnit,
  },
] as const;
