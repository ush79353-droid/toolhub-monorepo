import type { WaterDemandResult } from './types';

const DISCLAIMER =
  'Planning estimate using Omni’s average, max-day, and peak-hour factors. Local design standards may differ.';

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

/**
 * Omni water demand:
 * ADWD = per_capita × population × allowance
 * MDD = maxDayRatio × ADWD
 * Peak L/s = (peakHourRatio × ADWD) / 86400
 */
export function calculateWaterDemand(nums: {
  population: number;
  waterPerCapitaLPerDay: number;
  allowanceFactor: number;
  maxDayRatio: number;
  peakHourRatio: number;
}): WaterDemandResult {
  const averageLPerDay =
    nums.waterPerCapitaLPerDay * nums.population * nums.allowanceFactor;
  const maximumLPerDay = nums.maxDayRatio * averageLPerDay;
  const peakLPerSec = (nums.peakHourRatio * averageLPerDay) / 86400;

  return {
    averageLPerDay: round4(averageLPerDay),
    maximumLPerDay: round4(maximumLPerDay),
    peakLPerSec: round4(peakLPerSec),
    interpretation: `Average ${round4(averageLPerDay)} L/day; peak ≈ ${round4(peakLPerSec)} L/s.`,
    disclaimer: DISCLAIMER,
  };
}
