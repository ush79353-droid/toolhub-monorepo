/**
 * Omni Lawn Mowing Cost Calculator (PKR denomination; no FX).
 * costArea = pricePerArea × area (same SI base m²)
 * costHour = pricePerHour × hours
 * mowingEff = speed × width × (errorMargin%/100)
 * mowingTime = area / mowingEff
 * https://www.omnicalculator.com/biology/mowing-cost
 */

import type { AreaUnit, LawnMowingCostResult } from './types';

export const SOURCE_NOTE =
  'Omni: cost = price×area or price×hours; efficiency = speed×width×margin; time = area/efficiency.';

export const DISCLAIMER =
  'Educational cost/time estimate only — actual quotes vary by terrain, travel, and service scope.';

const M2_PER: Record<AreaUnit, number> = {
  m2: 1,
  ha: 10_000,
  acre: 4046.8564224,
};

export function areaToM2(value: number, unit: AreaUnit): number {
  return value * M2_PER[unit];
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateLawnMowingCost(input: {
  mode: 'cost' | 'efficiency';
  chargeType: 'perArea' | 'perHour';
  pricePerArea: number;
  areaValue: number;
  areaUnit: AreaUnit;
  priceUnit: AreaUnit;
  pricePerHour: number;
  hours: number;
  mowAreaValue: number;
  mowAreaUnit: AreaUnit;
  mowSpeedMps: number;
  mowWidthM: number;
  errorMarginPercent: number;
}): LawnMowingCostResult {
  if (input.mode === 'cost') {
    if (input.chargeType === 'perArea') {
      if (!(input.pricePerArea >= 0) || !(input.areaValue > 0)) {
        throw new Error('Enter a non-negative price and positive area.');
      }
      const areaM2 = areaToM2(input.areaValue, input.areaUnit);
      const pricePerM2 =
        input.pricePerArea / M2_PER[input.priceUnit];
      const totalCost = pricePerM2 * areaM2;
      return {
        mode: 'cost',
        totalCost: round(totalCost, 2),
        mowingEfficiencyM2s: null,
        mowingTimeHours: null,
        interpretation: `Total mowing cost ≈ ${round(totalCost, 2)} PKR.`,
        sourceNote: SOURCE_NOTE,
        disclaimer: DISCLAIMER,
      };
    }
    if (!(input.pricePerHour >= 0) || !(input.hours > 0)) {
      throw new Error('Enter a non-negative hourly price and positive hours.');
    }
    const totalCost = input.pricePerHour * input.hours;
    return {
      mode: 'cost',
      totalCost: round(totalCost, 2),
      mowingEfficiencyM2s: null,
      mowingTimeHours: null,
      interpretation: `Total mowing cost ≈ ${round(totalCost, 2)} PKR.`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (!(input.mowAreaValue > 0) || !(input.mowSpeedMps > 0) || !(input.mowWidthM > 0)) {
    throw new Error('Enter positive mow area, speed (m/s), and width (m).');
  }
  if (!(input.errorMarginPercent > 0) || input.errorMarginPercent > 100) {
    throw new Error('Error margin must be between 0 and 100%.');
  }

  const areaM2 = areaToM2(input.mowAreaValue, input.mowAreaUnit);
  const margin = input.errorMarginPercent / 100;
  const mowingEfficiencyM2s =
    input.mowSpeedMps * input.mowWidthM * margin;
  const mowingTimeHours = areaM2 / mowingEfficiencyM2s / 3600;

  return {
    mode: 'efficiency',
    totalCost: null,
    mowingEfficiencyM2s: round(mowingEfficiencyM2s, 6),
    mowingTimeHours: round(mowingTimeHours, 6),
    interpretation: `Mower efficiency ≈ ${round(mowingEfficiencyM2s, 4)} m²/s; time ≈ ${round(mowingTimeHours, 4)} h.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
