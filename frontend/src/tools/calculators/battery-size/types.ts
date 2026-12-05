/**
 * Battery Size Calculator — size Ah from load W, V, duration, reserve %.
 * Lead-acid & Li-ion: Bn = (100 × Il × t) / (100 − Q); lead-acid (1+e) with e=0.
 */

export const MODEL_NOTE =
  'Il = P/V. Ideal Ah = Il×t. Required nominal Bn = (100×Il×t)/(100−Q) where Q% must remain. Lead-acid uses the same core with e=0 (no invented Peukert factor).';

export const DISCLAIMER =
  'Planning estimate only. Real packs need manufacturer DoD limits, temperature derating, inverter efficiency, and aging. Do not discharge beyond chemistry recommendations.';

export const GUIDANCE_NOTE =
  'Enter application load (W), pick lead-acid or lithium-ion, voltage, required hours, and reserve/remaining-charge %. Load current and required Ah update automatically. Defaults: 120 W · lead-acid · 12 V · 5 h · 20%.';

export type BatteryChemistry = 'lead-acid' | 'lithium-ion';

export interface BatterySizeInput {
  applicationLoad: string;
  batteryType: BatteryChemistry;
  voltage: string;
  requiredDuration: string;
  /** Q — percentage of charge that should remain (reserve). */
  remainingCharge: string;
  /** Optional nominal Ah to also show remaining Ah of an existing pack. */
  nominalCapacity: string;
}

export interface BatterySizeResult {
  batteryType: BatteryChemistry;
  applicationLoadW: number;
  voltageV: number;
  loadCurrentA: number;
  requiredDurationH: number;
  reservePercent: number;
  usableDischargePercent: number;
  idealCapacityAh: number;
  requiredCapacityAh: number;
  remainingCapacityAh: number | null;
  formulaLabel: string;
  explanation: string;
  displayRequiredAh: string;
  displayLoadCurrent: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type BsFieldErrors = {
  form?: string;
  applicationLoad?: string;
  voltage?: string;
  requiredDuration?: string;
  remainingCharge?: string;
  nominalCapacity?: string;
};

export function createEmptyInput(): BatterySizeInput {
  return {
    applicationLoad: '120',
    batteryType: 'lead-acid',
    voltage: '12',
    requiredDuration: '5',
    remainingCharge: '20',
    nominalCapacity: '',
  };
}

export function createBlankInput(): BatterySizeInput {
  return {
    applicationLoad: '',
    batteryType: 'lead-acid',
    voltage: '',
    requiredDuration: '',
    remainingCharge: '',
    nominalCapacity: '',
  };
}
