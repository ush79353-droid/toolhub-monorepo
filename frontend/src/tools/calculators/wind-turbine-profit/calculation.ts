import type { WindTurbineProfitResult } from './types';

const DISCLAIMER =
  'Daily profit = energy × tariff − daily turbine cost. Physics branch uses idealized ½ρAv³ power.';

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

/** Daily kWh from continuous mechanical power (W) at given efficiency %. */
export function dailyKwhFromWind(nums: {
  airflowAreaM2: number;
  airDensity: number;
  windSpeedMs: number;
  efficiencyPct: number;
}): number {
  const powerW =
    0.5 *
    nums.airDensity *
    nums.airflowAreaM2 *
    nums.windSpeedMs ** 3 *
    (nums.efficiencyPct / 100);
  return (powerW * 24) / 1000;
}

export function calculateWindTurbineProfit(nums: {
  generatedPowerKwhPerDay: number;
  electricityPricePkrPerKwh: number;
  turbineCostPkrPerDay: number;
}): WindTurbineProfitResult {
  const profit =
    nums.generatedPowerKwhPerDay * nums.electricityPricePkrPerKwh -
    nums.turbineCostPkrPerDay;
  return {
    generatedPowerKwhPerDay: round4(nums.generatedPowerKwhPerDay),
    profitPkrPerDay: round4(profit),
    interpretation: `Daily profit ≈ ${round4(profit)} PKR.`,
    disclaimer: DISCLAIMER,
  };
}
