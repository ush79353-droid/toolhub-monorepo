export type CapacityUnit = 'Ah' | 'mAh';
export type CurrentUnit = 'A' | 'mA';
export type TimeDisplayUnit = 'hours' | 'minutes' | 'hours-and-minutes';

export type BatteryType =
  | 'lithium-ion'
  | 'lifepo4'
  | 'lead-acid'
  | 'agm'
  | 'gel'
  | 'nimh';

/**
 * Planning efficiencies for the simplified Ah/current model.
 * Not universal lab measurements—adjustable assumptions for estimates only.
 */
export const BATTERY_EFFICIENCY: Record<BatteryType, number> = {
  'lithium-ion': 0.9,
  lifepo4: 0.95,
  'lead-acid': 0.85,
  agm: 0.85,
  gel: 0.85,
  nimh: 0.85,
};

export const BATTERY_TYPE_OPTIONS: ReadonlyArray<{
  value: BatteryType;
  label: string;
}> = [
  { value: 'lithium-ion', label: 'Lithium-ion' },
  { value: 'lifepo4', label: 'Lithium iron phosphate (LiFePO4)' },
  { value: 'lead-acid', label: 'Lead-acid' },
  { value: 'agm', label: 'AGM' },
  { value: 'gel', label: 'Gel' },
  { value: 'nimh', label: 'Nickel-metal hydride (NiMH)' },
];

export const MODEL_NOTE =
  'Estimated charging time = remaining capacity (Ah) ÷ (charging current × assumed efficiency). Remaining capacity = capacity × (1 − SOC/100). Efficiencies are configurable planning assumptions by chemistry, not guarantees. Real chargers use CC/CV profiles, taper near full, BMS limits, temperature, and age effects.';

export const DISCLAIMER =
  'Educational estimate only—not a substitute for manufacturer charging instructions. Actual charging time may vary depending on the charger, battery condition, temperature, and charging profile.';

export interface BatteryChargeTimeInput {
  batteryCapacity: string;
  capacityUnit: CapacityUnit;
  chargingCurrent: string;
  currentUnit: CurrentUnit;
  stateOfCharge: string;
  batteryType: BatteryType;
  timeDisplayUnit: TimeDisplayUnit;
}

export interface BatteryChargeTimeResult {
  normalizedCapacityAh: number;
  normalizedCurrentA: number;
  remainingCapacityAh: number;
  chargingEfficiency: number;
  effectiveChargingCurrentA: number;
  estimatedHours: number;
  estimatedTotalMinutes: number;
  formattedTime: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type BatteryChargeTimeFieldErrors = {
  form?: string;
  batteryCapacity?: string;
  chargingCurrent?: string;
  stateOfCharge?: string;
};

export function createEmptyInput(): BatteryChargeTimeInput {
  return {
    batteryCapacity: '100',
    capacityUnit: 'Ah',
    chargingCurrent: '20',
    currentUnit: 'A',
    stateOfCharge: '0',
    batteryType: 'lithium-ion',
    timeDisplayUnit: 'hours-and-minutes',
  };
}

export function createBlankInput(): BatteryChargeTimeInput {
  return {
    batteryCapacity: '',
    capacityUnit: 'Ah',
    chargingCurrent: '',
    currentUnit: 'A',
    stateOfCharge: '',
    batteryType: 'lithium-ion',
    timeDisplayUnit: 'hours-and-minutes',
  };
}
