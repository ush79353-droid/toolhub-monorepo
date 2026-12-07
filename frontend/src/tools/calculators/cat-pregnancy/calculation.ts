/**
 * Cat pregnancy due date: mating date + 63 days (typical).
 * Healthy range often cited 58–71 days after mating.
 * Source: https://www.omnicalculator.com/biology/cat-pregnancy
 */

import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import type { CatPregnancyResult } from './types';

export const AVERAGE_GESTATION_DAYS = 63;
export const EARLIEST_GESTATION_DAYS = 58;
export const LATEST_GESTATION_DAYS = 71;

export const SOURCE_NOTE =
  'Omni: due date ≈ mating + 63 days; typical range 58–71 days.';

export const DISCLAIMER =
  'Educational calendar estimate only. Gestation varies; a veterinarian should confirm pregnancy and timing.';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(iso: string): boolean {
  if (!ISO_DATE.test(iso)) return false;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function formatUsDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${m}/${d}/${y}`;
}

export function calculateCatPregnancy(matingDateIso: string): CatPregnancyResult {
  if (!isValidIsoDate(matingDateIso)) {
    throw new Error('Enter a valid mating date.');
  }

  const dueDateIso = addDaysToIsoDate(matingDateIso, AVERAGE_GESTATION_DAYS);
  const earliestIso = addDaysToIsoDate(matingDateIso, EARLIEST_GESTATION_DAYS);
  const latestIso = addDaysToIsoDate(matingDateIso, LATEST_GESTATION_DAYS);

  return {
    dueDateIso,
    earliestIso,
    latestIso,
    dueDateLabel: formatUsDate(dueDateIso),
    rangeLabel: `${formatUsDate(earliestIso)} – ${formatUsDate(latestIso)}`,
    interpretation: `Typical due date ${formatUsDate(dueDateIso)} (mating + ${AVERAGE_GESTATION_DAYS} days). Expected window ${formatUsDate(earliestIso)} to ${formatUsDate(latestIso)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
