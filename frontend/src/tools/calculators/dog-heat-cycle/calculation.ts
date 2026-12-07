/**
 * Omni Dog Heat Cycle.
 * Heat window: firstDay + 18 … + 21 days.
 * Next cycle typical: +152 days (≈5 mo) … +244 days (≈8 mo).
 * Optional: next = firstDay + round(months × 30.44) days.
 * https://www.omnicalculator.com/biology/dog-heat-cycle
 */

import type { DogHeatCycleResult } from './types';

export const HEAT_END_EARLY_DAYS = 18;
export const HEAT_END_LATE_DAYS = 21;
export const NEXT_EARLY_DAYS = 152;
export const NEXT_LATE_DAYS = 244;
export const DAYS_PER_MONTH = 30.44;

export const SOURCE_NOTE =
  'Omni: heat ~18–21 days from start; next heat ~5–8 months (152–244 days) or custom months×30.44.';

export const DISCLAIMER =
  'Calendar estimate only — cycles vary by breed and individual. Confirm breeding timing with a veterinarian.';

function parseYmd(raw: string): Date {
  const m = raw.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) throw new Error('Enter the first day as YYYY-MM-DD.');
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== mo - 1 ||
    dt.getUTCDate() !== d
  ) {
    throw new Error('Enter a valid calendar date.');
  }
  return dt;
}

function addDays(base: Date, days: number): Date {
  const out = new Date(base.getTime());
  out.setUTCDate(out.getUTCDate() + days);
  return out;
}

function formatYmd(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function calculateDogHeatCycle(input: {
  firstDay: string;
  cycleLengthMonths: number | null;
}): DogHeatCycleResult {
  const start = parseYmd(input.firstDay);
  const heatEndEarly = formatYmd(addDays(start, HEAT_END_EARLY_DAYS));
  const heatEndLate = formatYmd(addDays(start, HEAT_END_LATE_DAYS));
  const nextHeatEarly = formatYmd(addDays(start, NEXT_EARLY_DAYS));
  const nextHeatLate = formatYmd(addDays(start, NEXT_LATE_DAYS));

  let nextHeatCustom: string | null = null;
  if (input.cycleLengthMonths != null) {
    if (!(input.cycleLengthMonths > 0) || !Number.isFinite(input.cycleLengthMonths)) {
      throw new Error('Cycle length must be a positive number of months.');
    }
    const days = Math.round(input.cycleLengthMonths * DAYS_PER_MONTH);
    nextHeatCustom = formatYmd(addDays(start, days));
  }

  return {
    heatEndEarly,
    heatEndLate,
    nextHeatEarly,
    nextHeatLate,
    nextHeatCustom,
    interpretation: `Heat roughly ${heatEndEarly}–${heatEndLate}; next cycle often ${nextHeatEarly}–${nextHeatLate}${nextHeatCustom ? ` (custom ≈ ${nextHeatCustom})` : ''}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
