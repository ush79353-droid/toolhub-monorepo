import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import type { SwineGestationInput, SwineGestationResult } from './types';

export const GESTATION_DAYS = 114;
export const EARLIEST_OFFSET = 112;
export const LATEST_OFFSET = 120;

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

/** Omni: farrowing = exposed + 114; window +112 … +120. */
export function calculateSwineGestation(
  input: SwineGestationInput,
): SwineGestationResult {
  let breeding = input.breedingDate.trim();
  let farrowing = input.farrowingDate.trim();

  if (input.lastEdited === 'breedingDate') {
    if (!isValidIsoDate(breeding)) {
      throw new Error('Enter a valid breeding date.');
    }
    farrowing = addDaysToIsoDate(breeding, GESTATION_DAYS);
  } else {
    if (!isValidIsoDate(farrowing)) {
      throw new Error('Enter a valid farrowing date.');
    }
    breeding = addDaysToIsoDate(farrowing, -GESTATION_DAYS);
  }

  return {
    breedingDateIso: breeding,
    farrowingDateIso: farrowing,
    earliestDueIso: addDaysToIsoDate(breeding, EARLIEST_OFFSET),
    latestDueIso: addDaysToIsoDate(breeding, LATEST_OFFSET),
    interpretation: `Breeding ${formatUsDate(breeding)} → farrowing ${formatUsDate(farrowing)} (+${GESTATION_DAYS} days). Window ${formatUsDate(addDaysToIsoDate(breeding, EARLIEST_OFFSET))}–${formatUsDate(addDaysToIsoDate(breeding, LATEST_OFFSET))}.`,
    sourceNote:
      'Omni Swine Gestation: farrowing = breeding + 114 days; typical window +112 to +120.',
    disclaimer:
      'Herd calendar estimate only — confirm with farm records and veterinary advice.',
  };
}
