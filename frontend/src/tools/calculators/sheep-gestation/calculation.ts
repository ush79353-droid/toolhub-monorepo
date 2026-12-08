import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import type { SheepGestationInput, SheepGestationResult } from './types';

export const GESTATION_DAYS = 147;
export const RANGE_START_OFFSET = 142;
export const RANGE_END_OFFSET = 152;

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

/** Omni: lambing = mating + 147; window mating+142 … mating+152. */
export function calculateSheepGestation(
  input: SheepGestationInput,
): SheepGestationResult {
  let mating = input.matingDate.trim();
  let lambing = input.lambingDate.trim();

  if (input.lastEdited === 'matingDate') {
    if (!isValidIsoDate(mating)) throw new Error('Enter a valid mating date.');
    lambing = addDaysToIsoDate(mating, GESTATION_DAYS);
  } else {
    if (!isValidIsoDate(lambing)) throw new Error('Enter a valid lambing date.');
    mating = addDaysToIsoDate(lambing, -GESTATION_DAYS);
  }

  const rangeStartIso = addDaysToIsoDate(mating, RANGE_START_OFFSET);
  const rangeEndIso = addDaysToIsoDate(mating, RANGE_END_OFFSET);

  return {
    matingDateIso: mating,
    lambingDateIso: lambing,
    rangeStartIso,
    rangeEndIso,
    interpretation: `Mating ${formatUsDate(mating)} → estimated lambing ${formatUsDate(lambing)} (+${GESTATION_DAYS} days). Typical window ${formatUsDate(rangeStartIso)}–${formatUsDate(rangeEndIso)}.`,
    sourceNote:
      'Omni Sheep Gestation: average lambing = mating + 147 days; range mating +142 to +152.',
    disclaimer:
      'Approximate flock calendar only — confirm with farm records and veterinary advice.',
  };
}
