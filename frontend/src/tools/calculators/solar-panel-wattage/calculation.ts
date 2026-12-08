import type { SolarPanelWattageResult } from './types';

const DISCLAIMER =
  'Wattage estimate only — shading, orientation, and system losses can change real output.';

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

/** Omni: kW = (kWh/year / 365 / sun-hours) × (offset% / efficiency%). */
export function calculateSolarPanelWattage(nums: {
  kwhPerYear: number;
  solarHoursPerDay: number;
  billOffsetPct: number;
  efficiencyPct: number;
}): SolarPanelWattageResult {
  const arraySizeKw =
    (nums.kwhPerYear / 365 / nums.solarHoursPerDay) *
    (nums.billOffsetPct / nums.efficiencyPct);

  return {
    arraySizeKw: round3(arraySizeKw),
    solarHoursUsed: nums.solarHoursPerDay,
    interpretation: `Required solar panel wattage ≈ ${round3(arraySizeKw)} kW.`,
    disclaimer: DISCLAIMER,
  };
}
