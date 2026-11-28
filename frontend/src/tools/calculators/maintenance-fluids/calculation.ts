/**
 * Pediatric maintenance fluids.
 *
 * Daily Holliday–Segar (mL/24 h):
 *   100 mL/kg for first 10 kg, 50 mL/kg for next 10 kg, 20 mL/kg thereafter.
 *
 * Hourly 4–2–1 rule (mL/h) — separate convention, not daily/24:
 *   4 mL/kg/h first 10 kg, 2 mL/kg/h next 10 kg, 1 mL/kg/h thereafter.
 * Fixture: 20 kg → 1500 mL/day and 60 mL/h (4–2–1).
 *
 * Bolus: educational 20 mL/kg isotonic bolus estimate (protocol-dependent;
 * some protocols use 10 mL/kg). Not automatic administration advice.
 *
 * Holliday MA, Segar WE. Pediatrics. 1957;19:823-832.
 */

import type { MaintenanceFluidsResult, WeightUnit } from './types';

export const SOURCE_NOTE =
  'Daily maintenance: Holliday–Segar piecewise 100/50/20 mL/kg/day. Hourly flow: 4–2–1 rule (not daily÷24). Educational pediatric fluid planning.';

export const DISCLAIMER =
  'Educational maintenance-fluid arithmetic only. Not a prescription. Bolus volume is protocol- and indication-dependent — verify before any administration.';

export function weightToKg(weight: number, unit: WeightUnit): number {
  return unit === 'kg' ? weight : weight * 0.45359237;
}

export function hollidaySegarDailyMl(weightKg: number): number {
  if (weightKg <= 0) return 0;
  if (weightKg <= 10) return 100 * weightKg;
  if (weightKg <= 20) return 1000 + 50 * (weightKg - 10);
  return 1500 + 20 * (weightKg - 20);
}

export function fourTwoOneHourlyMl(weightKg: number): number {
  if (weightKg <= 0) return 0;
  if (weightKg <= 10) return 4 * weightKg;
  if (weightKg <= 20) return 40 + 2 * (weightKg - 10);
  return 60 + 1 * (weightKg - 20);
}

export function calculateMaintenanceFluids(
  weightKg: number,
): MaintenanceFluidsResult {
  const dailyMl = Math.round(hollidaySegarDailyMl(weightKg) * 10) / 10;
  const hourly421Ml = Math.round(fourTwoOneHourlyMl(weightKg) * 10) / 10;
  const dailyDividedBy24 = Math.round((dailyMl / 24) * 10) / 10;
  const bolus20MlPerKg = Math.round(20 * weightKg * 10) / 10;

  return {
    weightKg,
    dailyMl,
    hourly421Ml,
    dailyDividedBy24,
    bolus20MlPerKg,
    bolusNote:
      'Shows 20 mL/kg as a common pediatric isotonic bolus factor for education. Some protocols use 10 mL/kg or other volumes — confirm indication and local protocol before any bolus.',
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
