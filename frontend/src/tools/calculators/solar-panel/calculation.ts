import type { SolarPanelResult } from './types';

const DISCLAIMER =
  'Sizing estimate only — shading, orientation, inverter losses, and local code rules can change the real array.';

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

/**
 * Omni solar array size (kW):
 * (kWh/year / 365 / peak-sun-hours) × (bill_offset% / efficiency%)
 * Panels = ceil(kW × 1000 / W_per_panel); area = panels × panel_m².
 */
export function calculateSolarPanel(nums: {
  kwhPerYear: number;
  solarHoursPerDay: number;
  billOffsetPct: number;
  efficiencyPct: number;
  panelAreaM2: number;
  powerPerPanelW: number;
  roofAreaM2?: number | null;
}): SolarPanelResult {
  const arraySizeKw =
    (nums.kwhPerYear / 365 / nums.solarHoursPerDay) *
    (nums.billOffsetPct / nums.efficiencyPct);
  const panelsNeeded = Math.ceil((arraySizeKw * 1000) / nums.powerPerPanelW);
  const requiredAreaM2 = nums.panelAreaM2 * panelsNeeded;
  const roofFits =
    nums.roofAreaM2 != null && Number.isFinite(nums.roofAreaM2)
      ? nums.roofAreaM2 >= requiredAreaM2
      : null;

  return {
    arraySizeKw: round3(arraySizeKw),
    panelsNeeded,
    requiredAreaM2: round3(requiredAreaM2),
    roofFits,
    solarHoursUsed: nums.solarHoursPerDay,
    interpretation: `About ${round3(arraySizeKw)} kW (~${panelsNeeded} × ${nums.powerPerPanelW} W panels; ${round3(requiredAreaM2)} m²).`,
    disclaimer: DISCLAIMER,
  };
}
