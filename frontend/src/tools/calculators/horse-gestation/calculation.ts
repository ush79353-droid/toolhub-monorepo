/**
 * Omni Horse / Mare Gestation.
 * foaling = mating + 338 days; earliest +331; latest +346.
 * https://www.omnicalculator.com/biology/horse-gestation
 */

import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import type { HorseGestationResult } from './types';

export const GESTATION_DAYS = 338;
export const EARLIEST_DAYS = 331;
export const LATEST_DAYS = 346;

export const SOURCE_NOTE =
  'Omni: foaling = mating + 338 days; typical window mating +331 to +346.';

export const DISCLAIMER =
  'Calendar estimate only — equine gestation varies; confirm with an equine veterinarian.';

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

function parseUtc(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function daysBetweenUtc(fromIso: string, toIso: string): number {
  const ms = parseUtc(toIso).getTime() - parseUtc(fromIso).getTime();
  return Math.round(ms / 86_400_000);
}

export function todayUtcIso(now = new Date()): string {
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-${String(now.getUTCDate()).padStart(2, '0')}`;
}

export function calculateHorseGestation(input: {
  matingDate: string;
  foalingDate: string;
  lastEdited: 'matingDate' | 'foalingDate';
  todayIso?: string;
}): HorseGestationResult {
  let matingDateIso = input.matingDate.trim();
  let foalingDateIso = input.foalingDate.trim();

  if (input.lastEdited === 'matingDate') {
    if (!isValidIsoDate(matingDateIso)) {
      throw new Error('Enter a valid mating date.');
    }
    foalingDateIso = addDaysToIsoDate(matingDateIso, GESTATION_DAYS);
  } else {
    if (!isValidIsoDate(foalingDateIso)) {
      throw new Error('Enter a valid foaling date.');
    }
    matingDateIso = addDaysToIsoDate(foalingDateIso, -GESTATION_DAYS);
  }

  if (!isValidIsoDate(matingDateIso) || !isValidIsoDate(foalingDateIso)) {
    throw new Error('Could not resolve mating and foaling dates.');
  }

  const earliestIso = addDaysToIsoDate(matingDateIso, EARLIEST_DAYS);
  const latestIso = addDaysToIsoDate(matingDateIso, LATEST_DAYS);
  const todayIso = input.todayIso ?? todayUtcIso();
  const daysUntilFoaling = daysBetweenUtc(todayIso, foalingDateIso);
  const pregnancyDay = daysBetweenUtc(matingDateIso, todayIso);

  return {
    matingDateIso,
    foalingDateIso,
    earliestIso,
    latestIso,
    matingDateLabel: formatUsDate(matingDateIso),
    foalingDateLabel: formatUsDate(foalingDateIso),
    earliestLabel: formatUsDate(earliestIso),
    latestLabel: formatUsDate(latestIso),
    daysUntilFoaling,
    pregnancyDay,
    interpretation: `Mating ${formatUsDate(matingDateIso)} → foaling ${formatUsDate(foalingDateIso)} (+${GESTATION_DAYS}d). Window ${formatUsDate(earliestIso)}–${formatUsDate(latestIso)}. Day ${pregnancyDay}; ${daysUntilFoaling >= 0 ? `${daysUntilFoaling}d until foaling` : `${Math.abs(daysUntilFoaling)}d past foaling`}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
